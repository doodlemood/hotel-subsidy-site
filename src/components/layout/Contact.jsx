import { Phone } from 'lucide-react';
import { SITE } from '../../constants/policy';
import SectionHeader from '../shared/SectionHeader';
import IntakeForm from '../forms/IntakeForm';

export default function Contact() {
  return (
    <section id="contact" className="cta-band py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Professional advisory"
          title="Request a project assessment"
          subtitle="Complete the confidential intake below for a structured review under your state's tourism policy. Our team will evaluate applicable incentives, regulatory approvals, and the recommended path forward."
        />

        <IntakeForm />

        <p className="contact-links mt-5 text-center text-sm text-slate-400">
          Prefer to speak directly?{' '}
          <a
            href={`tel:${SITE.phone}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#c9a96e] hover:underline"
          >
            <Phone className="h-3.5 w-3.5" />
            {SITE.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
