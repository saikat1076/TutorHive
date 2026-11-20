
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MdEmail, MdOutlineVerified } from "react-icons/md";
import { FaGraduationCap, FaSearch } from "react-icons/fa";
import { IoLanguageSharp } from "react-icons/io5";

const API_URL = import.meta.env.VITE_TUTORS_API_URL;

const FindTutors = ({ tutors: initialTutors, category: categoryProp = "" }) => {
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const category = categoryProp || queryParams.get("category") || "";

  const [tutors, setTutors] = useState(
    Array.isArray(initialTutors) ? initialTutors : []
  );
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(!Array.isArray(initialTutors));
  const [error, setError] = useState("");

  useEffect(() => {
    if (Array.isArray(initialTutors)) {
      setTutors(initialTutors);
      setLoading(false);
      setError("");
      return;
    }

    if (!API_URL) {
      setLoading(false);
      setError(
        "Tutor API URL is not configured. Set VITE_TUTORS_API_URL in your .env file."
      );
      return;
    }

    const controller = new AbortController();

    const fetchTutors = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load tutors (${response.status})`);
        }

        const data = await response.json();

        const tutorList = Array.isArray(data)
          ? data
          : Array.isArray(data.tutors)
            ? data.tutors
            : Array.isArray(data.data)
              ? data.data
              : null;

        if (!tutorList) {
          throw new Error(
            "Unexpected API response. The endpoint must return an array of tutors."
          );
        }

        setTutors(tutorList);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load tutors.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTutors();

    return () => controller.abort();
  }, [initialTutors]);

  const filteredTutors = tutors.filter((tutor) => {
    const search = searchText.trim().toLowerCase();

    const tutorCategory = String(tutor.category || "").toLowerCase();
    const tutorName = String(
      tutor.lecturer?.userName || tutor.userName || ""
    ).toLowerCase();
    const description = String(tutor.description || "").toLowerCase();

    const matchesCategory =
      !category || tutorCategory === category.toLowerCase();

    const matchesSearch =
      !search ||
      tutorCategory.includes(search) ||
      tutorName.includes(search) ||
      description.includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto mb-8 max-w-7xl text-center"
      >
        <h1 className="mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
          {category ? `${category} Tutors` : "Discover Expert Tutors"}
        </h1>

        <p className="text-gray-600">
          Find the right tutor to help you achieve your learning goals.
        </p>
      </motion.div>

      {/* Search bar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto mb-8 max-w-2xl"
      >
        <div className="relative">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-lg text-gray-400" />

          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by subject, tutor name, or description..."
            aria-label="Search tutors"
            className="w-full rounded-full border-2 border-gray-200 bg-white py-4 pl-12 pr-5 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </motion.div>

      <div className="mx-auto max-w-7xl">
        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <span className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
            <p className="text-gray-600">Loading tutors...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-white p-6 text-center shadow-sm">
            <p className="mb-3 font-semibold text-red-600">
              Could not load tutors
            </p>
            <p className="mb-4 text-sm text-gray-600">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full bg-blue-600 px-6 py-2 font-medium text-white transition hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Tutor grid */}
        {!loading && !error && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {filteredTutors.length} tutor
                {filteredTutors.length !== 1 ? "s" : ""} found
              </p>

              {searchText && (
                <button
                  type="button"
                  onClick={() => setSearchText("")}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredTutors.map((tutor, index) => {
                  const tutorId = tutor._id || tutor.id;
                  const lecturer = tutor.lecturer || tutor;
                  const tutorName = lecturer.userName || "Tutor";
                  const photo =
                    lecturer.photo ||
                    "https://placehold.co/120x120?text=Tutor";

                  return (
                    <motion.article
                      key={tutorId || `${tutorName}-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      whileHover={{ y: -4 }}
                      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-shadow hover:shadow-xl"
                    >
                      <div className="p-5 sm:p-6">
                        {/* Tutor information */}
                        <div className="mb-5 flex items-center gap-4">
                          <div className="relative shrink-0">
                            <img
                              src={photo}
                              alt={tutorName}
                              onError={(event) => {
                                event.currentTarget.onerror = null;
                                event.currentTarget.src =
                                  "https://placehold.co/120x120?text=Tutor";
                              }}
                              className="h-16 w-16 rounded-full border-2 border-blue-100 object-cover"
                            />

                            <span className="absolute -bottom-1 -right-1 rounded-full bg-blue-600 p-1">
                              <MdOutlineVerified className="text-lg text-white" />
                            </span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <h2 className="break-words text-lg font-bold text-gray-800">
                              {tutorName}
                            </h2>

                            <span className="mt-1 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                              Tutor
                            </span>

                            <p className="mt-2 text-sm text-gray-500">
                              ⭐ {tutor.rating ?? "N/A"} / 5 ·{" "}
                              {tutor.review ?? 0} reviews
                            </p>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="mb-5 flex items-center justify-between gap-3 rounded-xl bg-blue-50 p-4">
                          <div>
                            <p className="text-2xl font-bold text-blue-700">
                              {tutor.price != null
                                ? `৳${tutor.price}`
                                : "Price unavailable"}
                            </p>
                            <p className="text-xs text-gray-500">
                              Per lesson
                            </p>
                          </div>

                          <Link
                            to={tutorId ? `/tutors/${tutorId}` : "/tutors"}
                            className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                          >
                            Book Now
                          </Link>
                        </div>

                        {/* Subject */}
                        <div className="mb-3 flex items-center gap-3 text-gray-700">
                          <FaGraduationCap className="shrink-0 text-xl text-purple-500" />
                          <span>
                            {tutor.category || "General"} Tutor
                          </span>
                        </div>

                        {/* Language */}
                        <div className="mb-4 flex items-center gap-3 text-gray-700">
                          <IoLanguageSharp className="shrink-0 text-xl text-green-500" />
                          <span>
                            {tutor.language ||
                              tutor.category ||
                              "Language not specified"}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="mb-5 line-clamp-3 min-h-12 text-sm leading-6 text-gray-600">
                          {tutor.description ||
                            "Contact this tutor to learn more about their experience and teaching style."}
                        </p>

                        {/* Contact */}
                        <div className="border-t border-gray-100 pt-4">
                          <Link
                            to={tutorId ? `/tutors/${tutorId}` : "/tutors"}
                            className="flex w-full items-center justify-center gap-2 rounded-full border border-blue-600 px-4 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                          >
                            <MdEmail className="text-lg" />
                            Contact Tutor
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Empty state */}
            {filteredTutors.length === 0 && (
              <div className="rounded-2xl bg-white px-5 py-14 text-center shadow-sm">
                <div className="mb-4 text-5xl">🔎</div>
                <h3 className="mb-2 text-xl font-bold text-gray-700">
                  No tutors found
                </h3>
                <p className="mb-5 text-gray-500">
                  Try another search term or explore a different category.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchText("")}
                  className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default FindTutors;
