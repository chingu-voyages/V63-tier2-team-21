import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Events from "./pages/Events";
import Attendees from "./pages/Attendees";
import Home from "./pages/Home";
import CreateEvent from "./pages/CreateEvent";
import AddAttendee from "./pages/AddAttendee";
import Results from "./pages/Results";

function App() {
  const appName = "EventFlow";
  const repoUrl = "https://github.com/chingu-voyages/V63-tier2-team-21";

  return (
    <div className="flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#F8FAFC] text-[#0F273F]">
      <Header appName={appName} />

      <main id="main-content" tabIndex={-1} className="w-full flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/new" element={<CreateEvent />} />
          <Route path="/attendees" element={<Attendees />} />
          <Route path="/attendees/new" element={<AddAttendee />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>

      <Footer repoUrl={repoUrl} />
    </div>
  );
}

export default App;
