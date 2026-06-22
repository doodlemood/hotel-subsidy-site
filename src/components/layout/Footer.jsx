import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { SITE, POLICY } from '../../constants/policy';
import { CITIES } from '../../constants/cities';

const FOOTER_LINKS = [
  { to: '/state-tourism-policies', label: 'State Policies' },
  { to: '/maharashtra-tourism-policy-2024', label: 'Policy 2024' },
  { to: '/hotel-subsidy-calculator', label: 'Calculator' },
  { to: '/fsi-waiver-hotels-maharashtra', label: 'FSI Waiver' },
  { to: '/stamp-duty-exemption-tourism', label: 'Stamp Duty' },
  { to: '/capital-investment-subsidy-hotels', label: 'Capital Subsidy' },
  { to: '/sgst-refund-hotels-maharashtra', label: 'SGST Refund' },
  { to: '/how-to-apply-mtdc-subsidy', label: 'How to Apply' },
  { to: '/tourism-zones-maharashtra', label: 'Zone Guide' },
  { to: '/cities', label: 'All Cities' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(201,169,110,0.12)] bg-[#0a0f18] text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="logo-mark h-10 w-10 text-sm">HS</span>
              <span className="text-lg font-extrabold text-white">{SITE.name}</span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-slate-400">
              {SITE.tagline}. We advise hotel developers on state tourism policies across India —
              registrations, stamp duty relief, capital subsidy, SGST/GST claims, and planning
              approvals.
            </p>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 font-bold text-[#c9a96e] transition hover:text-[#d4bc8a]"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              Policy Guides
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {FOOTER_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              City Guides
            </h3>
            <ul className="space-y-2 text-sm">
              {CITIES.map(({ path, name }) => (
                <li key={path}>
                  <Link to={path} className="text-slate-400 transition hover:text-white">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              Maharashtra reference
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>GR: {POLICY.grNumber}</li>
              <li>Notified: {POLICY.notifiedDate}</li>
              <li>Valid until: {POLICY.validUntil}</li>
              <li className="leading-relaxed">Nodal Agency: {POLICY.nodalAgency}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {SITE.name}. State tourism policy advisory for hotel
          developers across India. Not affiliated with any state government.
        </div>
      </div>
    </footer>
  );
}
