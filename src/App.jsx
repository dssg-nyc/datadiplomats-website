import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import useScrollReveal from './components/useScrollReveal';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Fellowship from './components/DataDiplomats';
import MarginRain from './components/MarginRain';
import Apps from './components/Apps';
import Research from './components/Research';
import Partner from './components/Partner';
import ImpactStories from './components/ImpactStories';
import ImpactArticle from './components/ImpactArticle';
import Give from './components/Give';
import GiveThankYou from './components/GiveThankYou';
import Workshops from './components/Workshops';
import Volunteer from './components/Volunteer';
import VolunteerOnboarding from './components/VolunteerOnboarding';
import ScrollToTop from './components/ScrollToTop';
import DonateBanner from './components/DonateBanner';
import CookieConsent from './components/CookieConsent';
import PrivacyPolicy from './components/legal/PrivacyPolicy';
import CookiePolicy from './components/legal/CookiePolicy';
import AiPolicy from './components/legal/AiPolicy';

// The program page used to live at /diplomats; Home forwards its #section links
// on to /fellowship.
const ToHome = () => {
  const { hash } = useLocation();
  return <Navigate to={{ pathname: '/', hash }} replace />;
};

function App() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  useScrollReveal(pathname);
  return (
      <div className={isHome ? 'App App--donate-banner' : 'App'}>
        <ScrollToTop />
        {isHome && <DonateBanner />}
        <MarginRain />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fellowship" element={<Fellowship />} />
          <Route path="/diplomats" element={<ToHome />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/volunteer/onboarding" element={<VolunteerOnboarding />} />
          <Route path="/research" element={<Research />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/impact-stories" element={<ImpactStories />} />
          <Route path="/impact-stories/:slug" element={<ImpactArticle />} />
          <Route path="/give" element={<Give />} />
          <Route path="/give/thank-you" element={<GiveThankYou />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/portfolio" element={<Navigate to="/apps" replace />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/ai-policy" element={<AiPolicy />} />
          <Route path="*" element={<ToHome />} />
        </Routes>
        <Footer />
        <CookieConsent />
      </div>
  );
}

export default App;
