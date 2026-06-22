import { Phone, FileText } from 'lucide-react';
import { SITE } from '../../constants/policy';

export default function MobileCallBar() {
  return (
    <div className="mobile-call-bar fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/98 px-3 py-2 backdrop-blur-lg lg:hidden">
      <div className="flex items-center gap-2">
        <a
          href="/#contact"
          className="btn-secondary inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-bold"
        >
          <FileText className="h-3.5 w-3.5" />
          Inquiry
        </a>
        <a
          href={`tel:${SITE.phone}`}
          className="btn-gold inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs"
        >
          <Phone className="h-3.5 w-3.5" />
          Call
        </a>
      </div>
    </div>
  );
}
