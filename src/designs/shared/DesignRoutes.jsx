import { Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from '../../components/ScrollToTop';
import JoinPage from '../../pages/JoinPage';
import PrivacyPolicyPage from '../../pages/PrivacyPolicyPage';
import CookiePolicyPage from '../../pages/CookiePolicyPage';
import TermsPage from '../../pages/TermsPage';
import { TRAINING, COACHING } from './services';

// The routes and the text-only pages are the same in every design.
export default function DesignRoutes({ design }) {
  const { Header, Footer, Home, About, Services, ServiceDetail, joinBackdrop = null, Stage } = design;
  return (
    <>
      <ScrollToTop />
      {Stage && <Stage />}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/training-xalc2" element={<ServiceDetail {...TRAINING} />} />
        <Route path="/services/coaching-npxcw" element={<ServiceDetail {...COACHING} />} />
        <Route path="/join" element={<JoinPage backdrop={joinBackdrop} />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/cookie-policy" element={<CookiePolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
