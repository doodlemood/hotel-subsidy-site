import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import MobileCallBar from './components/layout/MobileCallBar';
import Footer from './components/layout/Footer';
import Contact from './components/layout/Contact';
import PageTransition from './components/shared/PageTransition';
import HomePage from './pages/HomePage';
import PolicyPage from './pages/PolicyPage';
import CalculatorPage from './pages/CalculatorPage';
import FsiPage from './pages/FsiPage';
import StampDutyPage from './pages/StampDutyPage';
import CapitalPage from './pages/CapitalPage';
import SgstPage from './pages/SgstPage';
import ApplyPage from './pages/ApplyPage';
import ZonesPage from './pages/ZonesPage';
import FaqPage from './pages/FaqPage';
import CitiesIndexPage from './pages/CitiesIndexPage';
import CityPage from './pages/CityPage';
import BlogIndexPage from './pages/BlogIndexPage';
import BlogPostPage from './pages/BlogPostPage';
import StatesIndexPage from './pages/StatesIndexPage';
import StatePolicyPage from './pages/StatePolicyPage';
import StateApplyPage from './pages/StateApplyPage';
import StateTopicPage from './pages/StateTopicPage';
import AboutPage from './pages/AboutPage';
import { CITIES } from './constants/cities';
import { STATE_APPLY_PATHS } from './constants/state-apply-routes';
import { STATE_GUIDE_PATHS } from './constants/state-guide-pages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <Routes>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/state-tourism-policies" element={<PageTransition><StatesIndexPage /></PageTransition>} />
        <Route path="/state-tourism-policies/:slug" element={<PageTransition><StatePolicyPage /></PageTransition>} />
        <Route path="/maharashtra-tourism-policy-2024" element={<PageTransition><PolicyPage /></PageTransition>} />
        <Route path="/hotel-subsidy-calculator" element={<PageTransition><CalculatorPage /></PageTransition>} />
        <Route path="/fsi-waiver-hotels-maharashtra" element={<PageTransition><FsiPage /></PageTransition>} />
        <Route path="/stamp-duty-exemption-tourism" element={<PageTransition><StampDutyPage /></PageTransition>} />
        <Route path="/capital-investment-subsidy-hotels" element={<PageTransition><CapitalPage /></PageTransition>} />
        <Route path="/sgst-refund-hotels-maharashtra" element={<PageTransition><SgstPage /></PageTransition>} />
        <Route path="/how-to-apply-mtdc-subsidy" element={<PageTransition><ApplyPage /></PageTransition>} />
        {STATE_APPLY_PATHS.map((path) => (
          <Route key={path} path={path} element={<PageTransition><StateApplyPage /></PageTransition>} />
        ))}
        {STATE_GUIDE_PATHS.map((path) => (
          <Route key={path} path={path} element={<PageTransition><StateTopicPage /></PageTransition>} />
        ))}
        <Route path="/tourism-zones-maharashtra" element={<PageTransition><ZonesPage /></PageTransition>} />
        <Route path="/faq" element={<PageTransition><FaqPage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/cities" element={<PageTransition><CitiesIndexPage /></PageTransition>} />
        {CITIES.map((city) => (
          <Route key={city.path} path={city.path} element={<PageTransition><CityPage /></PageTransition>} />
        ))}
        <Route path="/blog" element={<PageTransition><BlogIndexPage /></PageTransition>} />
        <Route path="/blog/:slug" element={<PageTransition><BlogPostPage /></PageTransition>} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="site-shell min-h-screen bg-mesh font-sans text-slate-900 antialiased">
        <Navbar />
        <main className="site-main">
          <AppRoutes />
        </main>
        <Contact />
        <Footer />
        <MobileCallBar />
      </div>
    </BrowserRouter>
  );
}
