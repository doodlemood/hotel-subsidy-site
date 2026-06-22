import { getStateBySlug } from './state-policies.js';

const APPLY_PATHS = {
  gujarat: '/how-to-apply-gujarat-tourism-subsidy',
  rajasthan: '/how-to-apply-rajasthan-tourism-subsidy',
  karnataka: '/how-to-apply-karnataka-tourism-subsidy',
  'andhra-pradesh': '/how-to-apply-andhra-pradesh-tourism-subsidy',
  telangana: '/how-to-apply-telangana-tourism-subsidy',
  'madhya-pradesh': '/how-to-apply-madhya-pradesh-tourism-subsidy',
};

const APPLY_SEO = {
  gujarat: {
    title: 'Gujarat Tourism Policy 2021–25 | How to Apply for Hotel Subsidy',
    description:
      'How to apply under Gujarat Tourism Policy 2021–25: High Priority Destination check, Gujarat Tourism registration, MoT certification, stamp duty reimbursement & capital subsidy claims after COD.',
    keywords:
      'gujarat tourism policy, how to apply gujarat tourism subsidy, gujarat hotel incentive application, GTP registration hotel, gujarat tourism portal apply',
  },
  rajasthan: {
    title: 'Rajasthan Tourism Policy 2025 | How to Apply for Hotel Subsidy',
    description:
      'How to apply under Rajasthan Tourism Policy 2025 (RTUP): tourism unit registration, RIPS capital vs SGST election, stamp duty exemption, double FAR approval & annual claims.',
    keywords:
      'rajasthan tourism policy, how to apply rajasthan tourism subsidy, RTUP registration hotel, RIPS 2024 tourism application, rajasthan hotel subsidy apply',
  },
  karnataka: {
    title: 'Karnataka Tourism Policy 2024–29 | How to Apply for Hotel Subsidy',
    description:
      'How to apply under Karnataka Tourism Policy 2024–29: Tourism Investment Facilitation Cell registration, stamp duty exemption before land purchase, building sanction & capital subsidy claims.',
    keywords:
      'karnataka tourism policy, how to apply karnataka tourism subsidy, KTP hotel registration, karnataka tourism investment facilitation',
  },
  'andhra-pradesh': {
    title: 'Andhra Pradesh Tourism Policy 2024–29 | How to Apply for Hotel Subsidy',
    description:
      'How to apply under Andhra Pradesh Tourism Policy 2024–29: single-window registration, stamp duty & conversion waivers before land purchase, tourism NOC & SGST reimbursement claims.',
    keywords:
      'andhra pradesh tourism policy, how to apply AP tourism subsidy, APTP hotel registration, andhra pradesh tourism single window',
  },
  telangana: {
    title: 'Telangana Tourism Policy 2025–30 | How to Apply for Hotel Subsidy',
    description:
      'How to apply under Telangana Tourism Policy 2025–30: tier classification by investment band, Telangana Tourism registration, land conversion waivers & GST reimbursement claims.',
    keywords:
      'telangana tourism policy, how to apply telangana tourism subsidy, TTP hotel registration, hyderabad tourism incentive application',
  },
  'madhya-pradesh': {
    title: 'Madhya Pradesh Tourism Policy 2025 | How to Apply for Hotel Subsidy',
    description:
      'How to apply under Madhya Pradesh Tourism Policy 2025 via invest.mp.gov.in: hotel category classification, stamp duty reimbursement, Tourism Investment Promotion Cell approvals & subsidy claims.',
    keywords:
      'madhya pradesh tourism policy, how to apply MP tourism subsidy, invest MP hotel registration, MP hotel capital subsidy apply',
  },
};

const APPLY_DOCS = {
  gujarat: [
    'Tourism-classified DPR with eligible FCI and employment projections',
    'High Priority Destination eligibility confirmation letter or annexure reference',
    'Land ownership / lease documents and development permission from ULB',
    'Entity registration, PAN, GST, and bank details',
    'MoT category certification for hotel/resort projects',
    'Purchase invoices and CA-certified FCI statement for post-COD claims',
  ],
  rajasthan: [
    'RTUP 2025 tourism unit registration application with room and land details',
    'RIPS Option I (SGST) or Option II (capital subsidy) election filing',
    'Land records, conversion order, and building plan approval',
    'Heritage certification (if applicable) under Rajasthan Heritage Policy',
    'Entity registration and GST compliance documents',
    'Annual CA-certified statements for RIPS claims',
  ],
  karnataka: [
    'DPR with location classification (inside/outside Bengaluru Urban)',
    'Department of Tourism project registration',
    'Stamp duty exemption application before land transaction',
    'Land conversion and building sanction with tourism use',
    'MoT certification where required',
    'Post-COD capital subsidy claim with audited FCI breakdown',
  ],
  'andhra-pradesh': [
    'AP Tourism single-window registration form and DPR',
    'Stamp duty reimbursement pre-approval before land purchase',
    'Land conversion charge waiver application',
    'Building and tourism NOCs from local authority',
    'Tourism unit registration certificate application',
    'SGST returns and capital subsidy claim documents after COD',
  ],
  telangana: [
    'DPR with investment band tier classification (₹10 Cr – ₹500 Cr)',
    'Telangana Tourism project registration',
    'Land conversion and stamp duty concession applications',
    'Building plan approval with tourism classification',
    'Employment projection for tier-locked benefits',
    'Annual GST reimbursement and capital subsidy filings',
  ],
  'madhya-pradesh': [
    'invest.mp.gov.in tourism project registration',
    'Hotel category classification (standard / deluxe / heritage / resort)',
    'Stamp duty reimbursement application',
    'Tourism Investment Promotion Cell approval letters',
    'MoT certification for star-category hotels',
    '3-year compliance undertaking and annual subsidy claim documents',
  ],
};

export function getStateApplyPath(slug) {
  return APPLY_PATHS[slug] ?? null;
}

export function getStateApplyByPath(path) {
  const slug = Object.entries(APPLY_PATHS).find(([, p]) => p === path)?.[0];
  if (!slug) return null;
  const state = getStateBySlug(slug);
  if (!state) return null;
  return {
    slug,
    path,
    state,
    seo: APPLY_SEO[slug],
    documents: APPLY_DOCS[slug] ?? [],
  };
}

export const STATE_APPLY_PATHS = Object.values(APPLY_PATHS);
