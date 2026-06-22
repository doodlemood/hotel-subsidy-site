import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getAllStateEntries } from '../../constants/state-policies';
import { StateCard } from '../shared/ContentCard';
import SectionHeader from '../shared/SectionHeader';
import { StaggerGrid, StaggerItem } from '../shared/AnimateIn';

export default function StatesPreview() {
  const states = getAllStateEntries();

  return (
    <section
      id="state-tourism-policies"
      aria-labelledby="state-tourism-policies-heading"
      className="border-t border-slate-200/80 bg-section-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            align="left"
            eyebrow="State tourism policies"
            title="State tourism policies in India — hotel subsidy guides"
            subtitle="Authoritative guides to each state tourism policy: Gujarat Tourism Policy, Rajasthan RTUP, Karnataka KTP, Andhra Pradesh APTP, Telangana TTP, Madhya Pradesh Tourism Policy 2025, and Maharashtra MTP 2024."
            className="mb-0"
          />
          <Link
            to="/state-tourism-policies"
            className="btn-ghost inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm"
          >
            Compare all policies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <nav aria-label="State tourism policy guides" className="mb-10 rounded-xl border border-slate-200 bg-[#faf9f7] p-5 sm:p-6">
          <p className="mb-4 text-sm leading-relaxed text-slate-600">
            Looking for a specific <strong>state tourism policy</strong>? Jump to the guide for your
            state — each page covers capital subsidy rates, stamp duty rules, SGST/GST
            reimbursement, eligibility, zones, and how to apply.
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {states.map((state) => (
              <li key={state.slug}>
                <Link
                  to={state.path}
                  className="group flex items-baseline justify-between gap-2 rounded-lg px-3 py-2 text-sm transition hover:bg-white"
                >
                  <span>
                    <span className="font-bold text-slate-900 group-hover:text-[#9a7b4f]">
                      {state.stateName} tourism policy
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">{state.policyName}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300 group-hover:text-[#9a7b4f]" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {states.map((state) => (
            <StaggerItem key={state.slug}>
              <StateCard state={state} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
