import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="page-breadcrumb-bar">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ol className="flex flex-wrap items-center gap-1 py-3 text-sm">
          {items.map((item, i) => (
            <li key={item.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-300" />}
              {i === items.length - 1 ? (
                <span className="font-semibold text-slate-800" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="inline-flex items-center gap-1 text-slate-500 transition hover:text-[#9a7b4f]"
                >
                  {i === 0 && <Home className="h-3.5 w-3.5" />}
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
