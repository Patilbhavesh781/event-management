/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import data from "../data/events.json";

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(data.events);
  const [joinedEvents, setJoinedEvents] = useState([]);
  const [filters, setFilters] = useState({
    type: "",
    location: "",
    date: "",
  });

  const joinEvent = (id) => {
    if (!joinedEvents.includes(id)) {
      setJoinedEvents([...joinedEvents, id]);
    }
  };

  const addEvent = (event) => {
    setEvents((prevEvents) => [
      ...prevEvents,
      { ...event, id: prevEvents.length + 1 },
    ]);
  };

  const filteredEvents = events.filter((event) => {
    return (
      (filters.type ? event.type === filters.type : true) &&
      (filters.location
        ? event.location.toLowerCase().includes(filters.location.toLowerCase())
        : true) &&
      (filters.date ? event.date === filters.date : true)
    );
  });

  return (
    <EventContext.Provider
      value={{
        allEvents: events,
        events: filteredEvents,
        joinEvent,
        addEvent,
        joinedEvents,
        filters,
        setFilters,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => useContext(EventContext);
