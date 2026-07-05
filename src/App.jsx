import { useMemo, useState } from "react";
import { useHotels } from "./hooks/useHotels.js";
import { useFavorites } from "./hooks/useFavorites.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Toolbar from "./components/Toolbar.jsx";
import HotelGrid from "./components/HotelGrid.jsx";
import HotelModal from "./components/HotelModal.jsx";
import Pagination from "./components/Pagination.jsx";
import Loader from "./components/Loader.jsx";
import EmptyState from "./components/EmptyState.jsx";

const PAGE_SIZE = 12;

const DEFAULT_FILTERS = {
  query: "",
  location: "",
  maxPrice: 10000,
  minRating: 0,
};

export default function App() {
  const { hotels, status, error, reload } = useHotels();
  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const locations = useMemo(() => {
    const set = new Set(hotels.map((h) => h.location));
    return [...set].sort();
  }, [hotels]);

  function updateFilters(patch) {
    setFilters((prev) => ({ ...prev, ...patch }));
    setCurrentPage(1);
  }

  function clearFilters() {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  }

  function handleSortChange(value) {
    setSortBy(value);
    setCurrentPage(1);
  }

  function toggleFavoritesView() {
    setShowFavoritesOnly((prev) => !prev);
    setCurrentPage(1);
  }

  const hasActiveFilters =
    filters.query !== "" ||
    filters.location !== "" ||
    filters.maxPrice !== DEFAULT_FILTERS.maxPrice ||
    filters.minRating !== DEFAULT_FILTERS.minRating;

  const filteredHotels = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    let result = hotels.filter((hotel) => {
      const matchesQuery =
        !query ||
        hotel.name.toLowerCase().includes(query) ||
        hotel.location.toLowerCase().includes(query);
      const matchesLocation =
        !filters.location || hotel.location === filters.location;
      const matchesPrice = hotel.price <= filters.maxPrice;
      const matchesRating = hotel.rating >= filters.minRating;
      const matchesFavorite = !showFavoritesOnly || favoriteIds.has(hotel.id);

      return (
        matchesQuery &&
        matchesLocation &&
        matchesPrice &&
        matchesRating &&
        matchesFavorite
      );
    });

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "rating-asc":
        result = [...result].sort((a, b) => a.rating - b.rating);
        break;
      case "name-asc":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [hotels, filters, sortBy, showFavoritesOnly, favoriteIds]);

  const totalPages = Math.max(1, Math.ceil(filteredHotels.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageHotels = filteredHotels.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function handlePageChange(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <Header
        favoriteCount={favoriteIds.size}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesView={toggleFavoritesView}
      />

      <main className="app__main">
        <Hero resultCount={hotels.length} />

        {status === "success" && (
          <Toolbar
            locations={locations}
            filters={filters}
            onFilterChange={updateFilters}
            sortBy={sortBy}
            onSortChange={handleSortChange}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        )}

        {status === "loading" && <Loader />}

        {status === "error" && (
          <EmptyState
            title="Couldn't load hotels"
            message={error || "Please check your connection and try again."}
            actionLabel="Retry"
            onAction={reload}
          />
        )}

        {status === "success" && filteredHotels.length === 0 && (
          <EmptyState
            title={
              showFavoritesOnly
                ? "No saved hotels yet"
                : "No hotels match your filters"
            }
            message={
              showFavoritesOnly
                ? "Tap the star on any hotel card to save it for later."
                : "Try widening your price range or clearing a filter."
            }
            actionLabel={showFavoritesOnly ? undefined : "Clear filters"}
            onAction={showFavoritesOnly ? undefined : clearFilters}
          />
        )}

        {status === "success" && filteredHotels.length > 0 && (
          <>
            <p className="results-count">
              Showing {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filteredHotels.length)} of{" "}
              {filteredHotels.length} stays
            </p>
            <HotelGrid
              hotels={pageHotels}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
              onOpenDetail={setSelectedHotel}
            />
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      <footer className="app__footer"></footer>

      {selectedHotel && (
        <HotelModal
          hotel={selectedHotel}
          isFavorite={isFavorite(selectedHotel.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedHotel(null)}
        />
      )}
    </div>
  );
}
