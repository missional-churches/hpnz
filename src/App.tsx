import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { EventPage } from "./pages/EventPage";
import { EventsPage } from "./pages/EventsPage";
import { MinistriesPage } from "./pages/MinistriesPage";
import { MinistryPage } from "./pages/MinistryPage";
import { SermonsPage } from "./pages/SermonsPage";
import { AboutUsPage } from "./pages/AboutUsPage";
import { ContactUsPage } from "./pages/ContactUsPage";
import { NewHerePage } from "./pages/NewHerePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { usePageMeta } from "./hooks/usePageMeta";

// Keeps document title, meta description, and canonical URL in sync with the active route
function RouteMeta() {
  usePageMeta();
  return null;
}

// Scrolls to the top of the page whenever the user navigates to a new route
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMeta />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/event/:dateSlug" element={<EventPage />} />
        <Route path="/events/:slug" element={<EventPage />} />
        <Route path="/ministries" element={<MinistriesPage />} />
        <Route path="/kids" element={<MinistryPage ministryKey="kids" />} />
        <Route path="/youth" element={<MinistryPage ministryKey="youth" />} />
        <Route path="/womens" element={<MinistryPage ministryKey="womens" />} />
        <Route path="/mens" element={<MinistryPage ministryKey="mens" />} />
        <Route path="/ladies" element={<Navigate to="/womens" replace />} />
        <Route path="/gents" element={<Navigate to="/mens" replace />} />
        <Route
          path="/outreach"
          element={<MinistryPage ministryKey="outreach" />}
        />
        <Route
          path="/seniors"
          element={<MinistryPage ministryKey="seniors" />}
        />
        <Route
          path="/bible-study"
          element={<MinistryPage ministryKey="bibleStudy" />}
        />
        <Route path="/sermons" element={<SermonsPage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route
          path="/plan-a-visit"
          element={<Navigate to="/contact-us" replace />}
        />
        <Route path="/new-here" element={<NewHerePage />} />
        <Route path="/team" element={<Navigate to="/about-us" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
