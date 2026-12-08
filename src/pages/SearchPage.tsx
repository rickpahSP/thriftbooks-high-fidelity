import { useEffect, useMemo, useRef, useState } from "react";
import { BookCover } from "../components/BookCover";
import {
  DEFAULT_FILTER_STATE,
  FilterBottomSheet,
  SORT_LABELS,
  filterAndSortBooks,
  formatPriceTagLabel,
  type SearchFilterState,
  type SortOption,
} from "../components/FilterBottomSheet";
import { Header, Icon } from "../components/Header";
import { useCart } from "../context/CartContext";
import { books, type Book, type View } from "../data/books";

export default function SearchPage({
  onNavigate,
  query,
  onSearch,
}: {
  onNavigate: (view: View, book?: Book, query?: string) => void;
  query: string;
  onSearch: (query: string) => void;
}) {
  const { addToCart } = useCart();

  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState<SearchFilterState>(DEFAULT_FILTER_STATE);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const [addedIsbn, setAddedIsbn] = useState<string | null>(null);

  const sortMenuRef = useRef<HTMLDivElement | null>(null);

  // Close sort dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!isSortMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target as Node)) {
        setIsSortMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSortMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSortMenuOpen]);

  const results = useMemo(
    () => filterAndSortBooks(books, query, filters),
    [query, filters],
  );

  // Active filter tags (excludes Sort since Sort has its own dedicated dropdown pill)
  const activeFilterTags = useMemo(() => {
    const tags: Array<{
      id: string;
      label: string;
      onRemove: () => void;
    }> = [];

    if (!filters.showOutOfStock) {
      tags.push({
        id: "hide-oos",
        label: "Hide Out of Stock",
        onRemove: () => setFilters((prev) => ({ ...prev, showOutOfStock: true })),
      });
    }

    const priceLabel = formatPriceTagLabel(filters.minPrice, filters.maxPrice);
    if (priceLabel) {
      tags.push({
        id: "price-range",
        label: `Price: ${priceLabel}`,
        onRemove: () => setFilters((prev) => ({ ...prev, minPrice: "", maxPrice: "" })),
      });
    }

    filters.excludedTerms.forEach((term) => {
      tags.push({
        id: `exclude-${term}`,
        label: `Exclude: "${term}"`,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            excludedTerms: prev.excludedTerms.filter((x) => x !== term),
          })),
      });
    });

    const multiSelectGroups: Array<{
      key:
        | "productTypes"
        | "genres"
        | "formats"
        | "conditions"
        | "collectibles"
        | "languages"
        | "additional";
      prefix?: string;
    }> = [
      { key: "productTypes" },
      { key: "genres" },
      { key: "formats" },
      { key: "conditions", prefix: "Condition: " },
      { key: "collectibles" },
      { key: "languages" },
      { key: "additional" },
    ];

    multiSelectGroups.forEach(({ key, prefix = "" }) => {
      filters[key].forEach((val) => {
        tags.push({
          id: `${key}-${val}`,
          label: `${prefix}${val}`,
          onRemove: () =>
            setFilters((prev) => ({
              ...prev,
              [key]: prev[key].filter((x) => x !== val),
            })),
        });
      });
    });

    return tags;
  }, [filters]);

  const handleSelectSort = (option: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy: option }));
    setIsSortMenuOpen(false);
  };

  const handleQuickAdd = (book: Book) => {
    addToCart(book, 1);
    setAddedIsbn(book.isbn);
    window.setTimeout(() => {
      setAddedIsbn((current) => (current === book.isbn ? null : current));
    }, 1800);
  };

  return (
    <>
      <Header
        onNavigate={onNavigate}
        showBack
        searchQuery={query}
        onSearch={onSearch}
      />

      <main className="search-page">
        {/* TOP SUMMARY & GRID/LIST VIEW TOGGLE */}
        <div className="search-page-heading">
          <div>
            <span className="eyebrow">
              {query.trim() ? `Results for "${query.trim()}"` : "All Books"}
            </span>
            <h1>
              {results.length} {results.length === 1 ? "book" : "books"}
            </h1>
            {query.trim() && (
              <button
                type="button"
                className="clear-query-link"
                onClick={() => onSearch("")}
              >
                Clear search "{query.trim()}" ×
              </button>
            )}
          </div>

          <button
            type="button"
            className="view-toggle"
            onClick={() => setLayout((prev) => (prev === "grid" ? "list" : "grid"))}
            aria-label={`Current view is ${layout}. Switch view`}
          >
            <Icon name={layout} size={18} />
            <span>{layout === "grid" ? "Grid" : "List"}</span>
          </button>
        </div>

        {/* FILTER BOTTOM SHEET TRIGGER + SEPARATE SORT DROPDOWN MENU */}
        <div className="search-toolbar" role="region" aria-label="Filter and sort controls">
          <button
            type="button"
            className="toolbar-pill toolbar-pill--primary"
            onClick={() => {
              setIsSortMenuOpen(false);
              setIsFilterSheetOpen(true);
            }}
          >
            <Icon name="filter" size={18} />
            <span>Filter</span>
            {activeFilterTags.length > 0 && (
              <b className="pill-badge">{activeFilterTags.length}</b>
            )}
          </button>

          <div className="sort-dropdown-wrap" ref={sortMenuRef}>
            <button
              type="button"
              className={`toolbar-pill ${isSortMenuOpen ? "is-active" : ""}`}
              aria-haspopup="listbox"
              aria-expanded={isSortMenuOpen}
              onClick={() => setIsSortMenuOpen((prev) => !prev)}
            >
              <Icon name="sort" size={17} />
              <span>Sort: {SORT_LABELS[filters.sortBy]}</span>
              <span className={`tb-chevron ${isSortMenuOpen ? "is-open" : ""}`}>
                <Icon name="chevron" size={16} />
              </span>
            </button>

            {isSortMenuOpen && (
              <div
                className="sort-dropdown-menu"
                role="listbox"
                aria-label="Sort books by"
              >
                {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => {
                  const isSelected = filters.sortBy === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`sort-dropdown-item ${isSelected ? "is-selected" : ""}`}
                      onClick={() => handleSelectSort(option)}
                    >
                      <span>{SORT_LABELS[option]}</span>
                      {isSelected && <Icon name="check" size={16} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ACTIVE FILTER TAGS */}
        {activeFilterTags.length > 0 && (
          <div className="active-tags-bar" role="region" aria-label="Active filters">
            <div className="active-tags-scroll">
              {activeFilterTags.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  className="filter-tag"
                  onClick={tag.onRemove}
                  aria-label={`Remove ${tag.label}`}
                >
                  <span>{tag.label}</span>
                  <Icon name="close" size={13} />
                </button>
              ))}
              {activeFilterTags.length > 1 && (
                <button
                  type="button"
                  className="filter-tag-clear"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...DEFAULT_FILTER_STATE,
                      sortBy: prev.sortBy,
                    }))
                  }
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
        )}

        {/* SEARCH RESULTS: GRID OR LIST VIEW */}
        {results.length === 0 ? (
          <section className="search-empty-state">
            <h2>No matching books found</h2>
            <p>
              Try removing a filter tag or broadening your price or search criteria.
            </p>
            <button
              type="button"
              className="checkout-button"
              onClick={() =>
                setFilters((prev) => ({
                  ...DEFAULT_FILTER_STATE,
                  sortBy: prev.sortBy,
                }))
              }
            >
              Reset All Filters
            </button>
          </section>
        ) : (
          <section
            className={`search-results search-results--${layout}`}
            aria-label="Search results"
          >
            {results.map((book) => {
              const isJustAdded = addedIsbn === book.isbn;
              return (
                <article className="search-card" key={book.isbn}>
                  <button
                    type="button"
                    className="search-card-cover"
                    onClick={() => onNavigate("product", book)}
                    aria-label={`View ${book.title}`}
                  >
                    <BookCover book={book} />
                    <span className="search-condition-badge">{book.condition}</span>
                  </button>

                  <div className="search-card-body">
                    <span className="stock-status">In stock</span>
                    <button
                      type="button"
                      className="search-card-title"
                      onClick={() => onNavigate("product", book)}
                    >
                      <h2>{book.longTitle || book.title}</h2>
                    </button>
                    <p className="search-card-author">by {book.author}</p>
                    <p className="search-card-edition">
                      {book.format} · {book.condition}
                    </p>
                    {layout === "list" && (
                      <p className="search-card-isbn">ISBN: {book.isbn}</p>
                    )}

                    <div className="search-card-footer">
                      <div className="price-row">
                        <strong>{book.price}</strong>
                        <del>{book.list}</del>
                      </div>
                      <button
                        type="button"
                        className={`item-cart ${isJustAdded ? "is-added" : ""}`}
                        onClick={() => handleQuickAdd(book)}
                      >
                        {isJustAdded ? "Added ✓" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      <FilterBottomSheet
        isOpen={isFilterSheetOpen}
        onClose={() => setIsFilterSheetOpen(false)}
        appliedFilters={filters}
        onApply={setFilters}
        sourceBooks={books}
        query={query}
      />
    </>
  );
}