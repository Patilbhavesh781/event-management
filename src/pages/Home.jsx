import { useState } from "react";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";

const Home = () => {
  const { events } = useEvents();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(events.length / itemsPerPage);
  const safeCurrentPage =
    totalPages === 0 ? 1 : Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const paginatedEvents = events.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <section className="mb-6 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold sm:text-3xl">Explore Local Events</h1>
        <p className="mt-2 text-sm text-blue-50 sm:text-base">
          Find workshops, meetups, music nights, and more near you.
        </p>
      </section>

      <FilterBar />

      <div className="mb-3 text-sm text-slate-600">
        Showing {paginatedEvents.length} of {events.length} events
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {paginatedEvents.length > 0 ? (
          paginatedEvents.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
            No events found for selected filters.
          </div>
        )}
      </div>

      <Pagination
        currentPage={safeCurrentPage}
        totalPages={totalPages}
        onPageChange={(page) => {
          const nextPage =
            totalPages === 0 ? 1 : Math.min(Math.max(page, 1), totalPages);
          setCurrentPage(nextPage);
        }}
      />
    </div>
  );
};

export default Home;
