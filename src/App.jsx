import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Events from "./pages/Events";
import Attendees from "./pages/Attendees";
import Home from "./pages/Home";
import CreateEvent from "./pages/CreateEvent";
import AddAttendee from "./pages/AddAttendee";

function App() {
  const appName = "Event Planner";
  const repoUrl = "https://github.com/chingu-voyages/V63-tier2-team-21";

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-100">
      <Header appName={appName} />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/new" element={<CreateEvent />} />
          <Route path="/attendees" element={<Attendees />} />
          <Route path="/attendees/new" element={<AddAttendee />} />
          <Route
            path="/results"
            element={
              <h1 className="text-3xl font-bold text-blue-600 text-center">
                Results
              </h1>
            }
          />
        </Routes>
      </main>

      <Footer repoUrl={repoUrl} />
    </div>
  );
}

export default App;
