import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { navDropdown } from '../../utils/motion';

export default function NavDropdown({
  id,
  label,
  isActive,
  isOpen,
  onToggle,
  onClose,
  index,
  items,
  menuWidth = 'w-56',
}) {
  const btnRef = useRef(null);
  const [menuStyle, setMenuStyle] = useState(null);

  const updatePosition = () => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const menuWidthPx = menuWidth === 'w-64' ? 256 : menuWidth === 'w-56' ? 224 : 192;
    setMenuStyle({
      top: rect.bottom + 6,
      left: Math.max(8, rect.right - menuWidthPx),
    });
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!isOpen) updatePosition();
    onToggle(id);
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={handleToggle}
        className={`nav-pill nav-pill--sm inline-flex shrink-0 items-center gap-0.5 ${
          isActive || isOpen ? 'nav-pill--active' : ''
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown
          className={`h-3 w-3 opacity-60 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isOpen && menuStyle && (
              <motion.div
                variants={navDropdown}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ top: menuStyle.top, left: menuStyle.left }}
                className={`nav-more-menu fixed z-[60] ${menuWidth} overflow-hidden rounded-lg border border-slate-200/80 bg-white py-1 shadow-xl shadow-slate-900/10`}
              >
                {index && (
                  <Link
                    to={index.to}
                    className={`block border-b border-slate-100 px-3 py-2 text-[12px] font-semibold transition ${
                      index.isActive
                        ? 'bg-[#f5f2ed] text-[#0f1623]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0f1623]'
                    }`}
                    onClick={onClose}
                  >
                    {index.label}
                  </Link>
                )}
                <div className="max-h-[min(70vh,22rem)] overflow-y-auto py-0.5">
                  {items.map(({ to, label: itemLabel, sub, isActive: itemActive }) => (
                    <Link
                      key={to}
                      to={to}
                      className={`block px-3 py-1.5 transition ${
                        itemActive
                          ? 'bg-[#f5f2ed] text-[#0f1623]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#0f1623]'
                      }`}
                      onClick={onClose}
                    >
                      <span className="block text-[12px] font-medium leading-snug">{itemLabel}</span>
                      {sub && (
                        <span className="block text-[10px] font-normal text-slate-400">{sub}</span>
                      )}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
