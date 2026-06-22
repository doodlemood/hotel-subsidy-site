import { getCalculatorState } from '../constants/calculator-policies';

const fmt = (n) => n.toFixed(2);

function resolveCapitalRate(zone, projectType, stateConfig) {
  const typeData = stateConfig.projectTypes[projectType];
  if (stateConfig.id === 'maharashtra' && typeData) {
    return { rate: typeData.capitalRate, cap: typeData.capitalCap };
  }
  return { rate: zone.capitalRate, cap: zone.capitalCap };
}

function calcStampDuty(landNum, zone, stampRate) {
  const stampDutyBase = landNum * stampRate;
  return stampDutyBase * (zone.stampDutyPct ?? 0);
}

function calcSgst(fciNum, zone) {
  if (!zone.sgstReimbursement || !zone.sgstYears) return 0;
  const annualSgstEstimate = fciNum * 0.02;
  const sgstTotal = annualSgstEstimate * zone.sgstYears * zone.sgstReimbursement;
  return Math.min(sgstTotal, fciNum);
}

function calcGst(fciNum, zone) {
  if (!zone.gstReimbursement || !zone.gstYears) return 0;
  const annualGstEstimate = fciNum * 0.025;
  const gstTotal = annualGstEstimate * zone.gstYears * zone.gstReimbursement;
  return Math.min(gstTotal, fciNum * 1.5);
}

function calcElectricity(fciNum, zone) {
  if (!zone.electricityDuty || !zone.electricityYears) return 0;
  const electricityAnnual = fciNum * 0.015;
  return electricityAnnual * zone.electricityDuty * zone.electricityYears;
}

/**
 * Indicative incentive estimator — state policy parameters from calculator-policies.js.
 * All figures are planning estimates; actual benefits depend on official approval.
 */
export function calculateIncentives({
  stateId = 'maharashtra',
  fci,
  landValue,
  zone,
  projectType,
  benefitTrack = 'capital',
}) {
  const fciNum = parseFloat(fci);
  const landNum = parseFloat(landValue) || fciNum * 0.3;

  if (Number.isNaN(fciNum) || fciNum <= 0) return null;

  const stateConfig = getCalculatorState(stateId);
  const zoneData = stateConfig.zones[zone];
  const typeData = stateConfig.projectTypes[projectType];

  if (!zoneData || !typeData) return null;

  if (zoneData.minFci && fciNum < zoneData.minFci) {
    return {
      error: `Minimum eligible FCI for this category is ₹${zoneData.minFci} Cr under ${stateConfig.policyName}.`,
      meta: { stateName: stateConfig.stateName, policyName: stateConfig.policyName },
    };
  }

  const { rate: capitalRate, cap: capitalCap } = resolveCapitalRate(zoneData, projectType, stateConfig);
  let capitalSubsidy = Math.min(fciNum * capitalRate, capitalCap);

  if (zoneData.bonusRate) {
    capitalSubsidy = Math.min(fciNum * (capitalRate + zoneData.bonusRate), capitalCap);
  }

  const stampDutySavings = calcStampDuty(landNum, zoneData, stateConfig.stampDutyRate);

  let sgst = 0;
  let gst = 0;
  const useSgstTrack =
    stateConfig.id === 'rajasthan' && benefitTrack === 'sgst';

  if (useSgstTrack) {
    capitalSubsidy = 0;
    sgst = calcSgst(fciNum, zoneData);
  } else if (stateConfig.id === 'rajasthan') {
    sgst = 0;
  } else if (stateConfig.incentives.includes('gst')) {
    gst = calcGst(fciNum, zoneData);
  } else if (stateConfig.incentives.includes('sgst')) {
    sgst = calcSgst(fciNum, zoneData);
  }

  const interestBenefit = zoneData.interestCeilingCr ?? 0;
  const electricitySavings = calcElectricity(fciNum, zoneData);

  const total = capitalSubsidy + stampDutySavings + sgst + gst + interestBenefit + electricitySavings;

  const sgstLabel = stateConfig.id === 'telangana' ? 'gst' : 'sgst';

  return {
    capitalSubsidy: fmt(capitalSubsidy),
    stampDuty: fmt(stampDutySavings),
    sgst: fmt(sgst),
    gst: fmt(gst),
    interest: fmt(interestBenefit),
    electricity: fmt(electricitySavings),
    total: fmt(total),
    meta: {
      stateId: stateConfig.id,
      stateName: stateConfig.stateName,
      policyName: stateConfig.policyName,
      policyPath: stateConfig.policyPath,
      nodalLabel: stateConfig.nodalLabel,
      disclaimer: stateConfig.disclaimer,
      capitalRate: `${(capitalRate * 100).toFixed(0)}%`,
      capitalCap,
      stampPct: `${((zoneData.stampDutyPct ?? 0) * 100).toFixed(0)}%`,
      sgstPct: zoneData.sgstReimbursement
        ? `${(zoneData.sgstReimbursement * 100).toFixed(0)}%`
        : zoneData.gstReimbursement
          ? `${(zoneData.gstReimbursement * 100).toFixed(0)}% GST`
          : '—',
      sgstYears: zoneData.sgstYears || zoneData.gstYears || 0,
      sgstLabel,
      zoneName: zoneData.name,
      benefitTrack: useSgstTrack ? 'SGST reimbursement' : benefitTrack === 'capital' ? 'Capital subsidy' : null,
      incentives: stateConfig.incentives,
    },
  };
}
