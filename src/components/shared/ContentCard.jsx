import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Landmark, MapPin } from 'lucide-react';
import { isMaharashtraCity } from '../../constants/cities';

export function CityCard({ city, zone, incentiveRows }) {
  const maharashtra = isMaharashtraCity(city);
  const rows = incentiveRows ?? [];

  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="card-premium card-accent-top group flex flex-col rounded-xl p-6"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="badge-tag">{maharashtra ? zone.name : city.policyShortName}</span>
        <span className="text-xs text-slate-400">
          {maharashtra ? `${city.stateName} · ${zone.stampDutyExemption * 100}% stamp` : city.categoryLabel}
        </span>
      </div>
      <h3 className="mb-2 text-xl font-bold text-slate-900 group-hover:text-navy">
        {city.name}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-500">{city.tagline}</p>

      {rows.length > 0 && (
        <dl className="mb-4 space-y-2.5 rounded-lg border border-slate-100 bg-slate-50/80 p-3.5">
          {rows.map(([label, value, note]) => (
            <div key={label} className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
              <div className="flex items-start justify-between gap-3 text-xs">
                <dt className="font-medium text-slate-500">{label}</dt>
                <dd className="shrink-0 text-right font-bold text-slate-900">{value}</dd>
              </div>
              {note && <p className="mt-0.5 text-[11px] leading-snug text-slate-400">{note}</p>}
            </div>
          ))}
        </dl>
      )}

      <div className="mb-4 flex items-start gap-1.5 text-xs text-slate-400">
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>{city.districts.slice(0, 2).join(', ')}</span>
      </div>
      <Link
        to={city.path}
        className="link-accent mt-auto inline-flex items-center gap-1.5 text-sm transition hover:gap-2"
      >
        View full subsidy guide
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.article>
  );
}

export function StateCard({ state }) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="card-premium card-accent-top group flex flex-col rounded-xl p-6"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="badge-tag">{state.shortName}</span>
      </div>
      <h3 className="mb-1 text-xl font-bold text-slate-900 group-hover:text-navy">
        {state.stateName}
      </h3>
      <p className="mb-2 text-xs font-medium text-slate-400">{state.policyName}</p>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500">{state.tagline}</p>
      <div className="mb-4 flex items-start gap-1.5 text-xs text-slate-400">
        <Landmark className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>{state.highlight}</span>
      </div>
      <Link
        to={state.path}
        className="link-accent inline-flex items-center gap-1.5 text-sm transition hover:gap-2"
      >
        View policy guide
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.article>
  );
}

export function BlogCard({ post }) {
  const date = new Date(post.publishedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="card-premium card-accent-top group flex flex-col rounded-xl p-6"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span className="badge-tag">{post.category}</span>
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {date}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {post.readTime}
        </span>
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900 group-hover:text-navy sm:text-xl">
        {post.title}
      </h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500">{post.description}</p>
      <Link
        to={`/blog/${post.slug}`}
        className="link-accent inline-flex items-center gap-1.5 text-sm transition hover:gap-2"
      >
        Read article
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.article>
  );
}
