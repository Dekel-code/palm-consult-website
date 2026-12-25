import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import PageHead from './components/PageHead';
import { COACHING, TRAINING } from './data/copy';
import { GUIDES, pathOf } from './data/guides';
import AboutPage from './pages/AboutPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import EducationPage from './pages/EducationPage';
import GuidePage from './pages/GuidePage';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import JoinPage from './pages/JoinPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ServicePage from './pages/ServicePage';
import ServicesPage from './pages/ServicesPage';
import TermsPage from './pages/TermsPage';
import WhoWeHelpPage from './pages/WhoWeHelpPage';
import './styles/base.css';
import './styles/site.css';

// The router comes from outside: see main.jsx and render.jsx. A new page also needs an entry in data/pages.js.
export default function App() {
  return (
    <>
      <PageHead />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/training-xalc2" element={<ServicePage key="training" {...TRAINING} />} />
        <Route path="/services/coaching-npxcw" element={<ServicePage key="coaching" {...COACHING} />} />
        <Route path="/education" element={<EducationPage />} />
        {GUIDES.map((guide) => (
          <Route key={guide.slug} path={pathOf(guide)} element={<GuidePage key={guide.slug} guide={guide} />} />
        ))}
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/who-we-help" element={<WhoWeHelpPage />} />
        <Route path="/join" element={<JoinPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/cookie-policy" element={<CookiePolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
