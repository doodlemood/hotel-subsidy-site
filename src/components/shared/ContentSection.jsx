export default function ContentSection({ children, className = '' }) {
  return (
    <article className={`content-shell mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 ${className}`}>
      <div className="prose-policy space-y-5 sm:space-y-6 text-[15px] text-slate-700 sm:text-base">{children}</div>
    </article>
  );
}

export function ContentH2({ children }) {
  return (
    <h2 className="!mt-0 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
      {children}
    </h2>
  );
}

export function ContentH3({ children }) {
  return <h3 className="text-base font-bold text-slate-900 sm:text-lg">{children}</h3>;
}

export function ContentP({ children }) {
  return <p className="leading-relaxed text-slate-600">{children}</p>;
}

export function ContentList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-relaxed text-slate-600">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b8956a]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function InfoTable({ headers, rows }) {
  return (
    <div className="table-responsive overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="table-scroll-wrap overflow-x-auto [-webkit-overflow-scrolling:touch]">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {headers.map((h) => (
                <th key={h} className="px-4 py-3.5 font-bold text-slate-900 sm:px-5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, i) => (
              <tr key={i} className="transition-colors hover:bg-[#faf9f7]">
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-3.5 text-slate-600 sm:px-5">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-cards p-1 sm:p-0">
        {rows.map((row, i) => (
          <div key={i} className="table-card">
            {row.map((cell, j) => (
              <div key={j} className="table-card__row">
                <span className="table-card__label">{headers[j]}</span>
                <span className="table-card__value">{cell}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Callout({ children, variant = 'info' }) {
  const styles = {
    info: 'callout-info',
    warning: 'callout-warning',
  };
  return (
    <aside className={`p-4 text-sm leading-relaxed sm:p-5 ${styles[variant]}`}>
      {children}
    </aside>
  );
}
