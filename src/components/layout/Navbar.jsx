import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { SITE } from '../../constants/policy';
import { getCityByPath } from '../../constants/cities';
import { buildNavDropdowns } from '../../constants/nav-states';
import NavDropdown from './NavDropdown';
import { navDropdown } from '../../utils/motion';

const MORE_LINKS = [
  { to: '/how-to-apply-mtdc-subsidy', label: 'How to Apply' },
  { to: '/faq', label: 'FAQ' },
  { to: '/fsi-waiver-hotels-maharashtra', label: 'FSI Guide' },
  { to: '/stamp-duty-exemption-tourism', label: 'Stamp Duty' },
  { to: '/capital-investment-subsidy-hotels', label: 'Capital Subsidy' },
  { to: '/sgst-refund-hotels-maharashtra', label: 'SGST Refund' },
  { to: '/tourism-zones-maharashtra', label: 'Zone Guide' },
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [moreMenuStyle, setMoreMenuStyle] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const moreBtnRef = useRef(null);
  const { pathname, hash, search } = useLocation();

  const searchParams = useMemo(() => new URLSearchParams(search), [search]);
  const city = pathname.startsWith('/hotel-subsidy-') ? getCityByPath(pathname) : null;
  const navDropdowns = buildNavDropdowns({
    pathname,
    searchParams,
    cityStateId: city?.stateId,
  });

  const updateMorePosition = () => {
    if (!moreBtnRef.current) return;
    const rect = moreBtnRef.current.getBoundingClientRect();
    setMoreMenuStyle({
      top: rect.bottom + 6,
      left: Math.max(8, rect.right - 192),
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname, hash, search]);

  useEffect(() => {
    if (openMenu !== 'more') return undefined;

    updateMorePosition();
    window.addEventListener('resize', updateMorePosition);
    window.addEventListener('scroll', updateMorePosition, true);

    return () => {
      window.removeEventListener('resize', updateMorePosition);
      window.removeEventListener('scroll', updateMorePosition, true);
    };
  }, [openMenu]);

  const isActive = (path) => (path === '/' ? pathname === '/' : pathname.startsWith(path));
  const moreActive = MORE_LINKS.some(({ to }) => isActive(to));

  const toggleMenu = (id) => {
    setOpenMenu((current) => (current === id ? null : id));
  };

  const closeMenus = () => setOpenMenu(null);

  const toggleMore = () => {
    if (openMenu !== 'more') updateMorePosition();
    toggleMenu('more');
  };

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'site-header--scrolled' : ''
      }`}
    >
      {openMenu && (
        <button
          type="button"
          className="fixed inset-0 z-[1] cursor-default bg-transparent"
          aria-label="Close menu"
          onClick={closeMenus}
        />
      )}
      <div className="relative z-[2] mx-auto flex h-11 max-w-6xl items-center gap-2 px-3 sm:h-12 sm:gap-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-2" onClick={closeMenus}>
          <span className="logo-mark logo-mark--sm h-7 w-7 text-[11px] sm:h-8 sm:w-8 sm:text-xs">
            HS
          </span>
          <span className="hidden text-sm font-extrabold tracking-tight text-slate-900 min-[420px]:inline sm:text-[15px]">
            <span className="hidden min-[520px]:inline">Hotel Subsidy </span>
            <span className="text-accent">Solutions</span>
          </span>
        </Link>

        <nav
          className="header-nav flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto"
          aria-label="Main"
        >
          <Link
            to="/"
            onClick={closeMenus}
            className={`nav-pill nav-pill--sm shrink-0 ${pathname === '/' ? 'nav-pill--active' : ''}`}
          >
            Home
          </Link>

          {navDropdowns.map((dropdown) => (
            <NavDropdown
              key={dropdown.id}
              id={dropdown.id}
              label={dropdown.label}
              isActive={dropdown.isActive}
              isOpen={openMenu === dropdown.id}
              onToggle={toggleMenu}
              onClose={closeMenus}
              index={dropdown.index}
              items={dropdown.items}
              menuWidth="w-64"
            />
          ))}

          <Link
            to="/blog"
            onClick={closeMenus}
            className={`nav-pill nav-pill--sm shrink-0 ${isActive('/blog') ? 'nav-pill--active' : ''}`}
          >
            Blog
          </Link>

          <button
            ref={moreBtnRef}
            type="button"
            onClick={toggleMore}
            className={`nav-pill nav-pill--sm shrink-0 ${moreActive || openMenu === 'more' ? 'nav-pill--active' : ''}`}
            aria-expanded={openMenu === 'more'}
            aria-haspopup="true"
          >
            More
          </button>
        </nav>

        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {openMenu === 'more' && moreMenuStyle && (
                <motion.div
                  variants={navDropdown}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={{ top: moreMenuStyle.top, left: moreMenuStyle.left }}
                  className="nav-more-menu fixed z-[60] w-48 overflow-hidden rounded-lg border border-slate-200/80 bg-white py-1 shadow-xl shadow-slate-900/10"
                >
                  {MORE_LINKS.map(({ to, label }) => (
                    <Link
                      key={to}
                      to={to}
                      className={`block px-3 py-1.5 text-[12px] font-medium transition ${
                        isActive(to)
                          ? 'bg-[#f5f2ed] text-[#0f1623]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#0f1623]'
                      }`}
                      onClick={closeMenus}
                    >
                      {label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>,
            document.body,
          )}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="/#contact"
            className="btn-secondary hidden rounded-md px-2.5 py-1.5 text-[11px] font-bold sm:inline-flex sm:px-3 sm:text-xs"
          >
            Inquiry
          </a>
          <a
            href={`tel:${SITE.phone}`}
            className="btn-primary inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-bold text-white sm:gap-1.5 sm:px-3 sm:text-xs"
          >
            <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">{SITE.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}
