import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { EventPage } from "./pages/EventPage";
import { MinistryPage } from "./pages/MinistryPage";
import { SermonsPage } from "./pages/SermonsPage";
import { LeadershipPage } from "./pages/LeadershipPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events/:slug" element={<EventPage />} />
        <Route path="/kids" element={<MinistryPage ministryKey="kids" />} />
        <Route path="/youth" element={<MinistryPage ministryKey="youth" />} />
        <Route
          path="/seniors"
          element={<MinistryPage ministryKey="seniors" />}
        />
        <Route
          path="/bible-study"
          element={<MinistryPage ministryKey="bibleStudy" />}
        />
        <Route path="/sermons" element={<SermonsPage />} />
        <Route path="/team" element={<LeadershipPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
