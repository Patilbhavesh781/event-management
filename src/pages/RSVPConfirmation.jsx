import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";

const RSVPConfirmation = () => {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <BackButton className="mb-4" />
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-green-700">
          Successfully Registered!
        </h1>
        <p className="mt-2 text-slate-700">
          We look forward to seeing you at the event.
        </p>
        <Link
          to="/"
          className="mt-5 inline-block rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Back To Home
        </Link>
      </div>
    </div>
  );
};

export default RSVPConfirmation;
