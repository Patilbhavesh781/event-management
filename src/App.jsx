import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { EventProvider } from "./context/EventContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import EventDetails from "./pages/EventDetails";
import RSVPConfirmation from "./pages/RSVPConfirmation";
import CreateEvent from "./pages/CreateEvent";

function App() {
  return (
    <EventProvider>
      <Router>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/confirmation" element={<RSVPConfirmation />} />
            <Route path="/create" element={<CreateEvent />} />
          </Routes>
        </main>
      </Router>
    </EventProvider>
  );
}

export default App;
