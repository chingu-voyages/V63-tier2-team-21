import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Events from "./pages/Events";
import Attendees from "./pages/Attendees";
import Home from "./pages/Home";
import CreateEvent from "./pages/CreateEvent";
import AddAttendee from "./pages/AddAttendee";
import Results from "./pages/Results";
import { getGuest, loginAsGuest, logoutGuest } from "./utils/storage";

function App() {
  const appName = "EventFlow";
  const repoUrl = "https://github.com/chingu-voyages/V63-tier2-team-21";
  const navigate = useNavigate();

  // initialize guest state from existing getGuest() helper
  const [guest, setGuest] = useState(() => getGuest());
  const isGuest = Boolean(guest?.isGuest);
  // call existing loginAsGuest() and send user to Events
  const handleEnterAsGuest = () => {
    const newGuest = loginAsGuest();
    setGuest(newGuest);
    navigate("/events");
  };

  // all existing logoutGuest() and send user back to Home
  const handleExitGuest = () => {
    logoutGuest();
    setGuest(null);
    navigate("/");
  };

  return (
    <div className="flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#F8FAFC] text-[#0F273F]">
      {/* pass guest state and enter/exit handlers to Header */}
      <Header
        appName={appName}
        isGuest={isGuest}
        onEnterAsGuest={handleEnterAsGuest}
        onExitGuest={handleExitGuest}
      />

      <main id="main-content" tabIndex={-1} className="w-full flex-1">
        <Routes>
          {/*pass guest state and enter handler to Home */}
          <Route
            path="/"
            element={
              <Home isGuest={isGuest} onEnterAsGuest={handleEnterAsGuest} />
            }
          />
          {/* gate all app routes behind isGuest; redirect to "/" if false */}
          <Route
            path="/events"
            element={isGuest ? <Events /> : <Navigate to="/" replace />}
          />
          <Route
            path="/events/new"
            element={isGuest ? <CreateEvent /> : <Navigate to="/" replace />}
          />
          <Route
            path="/attendees"
            element={isGuest ? <Attendees /> : <Navigate to="/" replace />}
          />
          <Route
            path="/attendees/new"
            element={isGuest ? <AddAttendee /> : <Navigate to="/" replace />}
          />
          <Route
            path="/results"
            element={isGuest ? <Results /> : <Navigate to="/" replace />}
          />
        </Routes>
      </main>

      <Footer repoUrl={repoUrl} />
    </div>
  );
}
export default App;
