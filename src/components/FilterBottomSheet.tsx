import { useEffect, useMemo, useRef, useState } from "react";
import { type Book } from "../data/books";
import { Icon } from "./Header";

export type CatalogBook = Book & {
  productType?: string;
  genres?: string[];
  collectibles?: string[];
  language?: string;
  additionalOptions?: string[];
  pubYear?: number;
  inStock?: boolean;
  popularityRank?: number;
};

export type SortOption =
  | "most-popular"
  | "relevance"
  | "bestsellers"
  | "title-asc"
  | "title-desc"
  | "pub-newest"
  | "pub-oldest"
  | "price-asc"
  | "price-desc";

export type AccordionSectionId =
  | "out-of-stock"
  | "price-range"
  | "exclude"
  | "product-types"
  | "genres"
  | "formats"
  | "conditions"
  | "collectibles"
  | "languages"
  | "additional";

export type SearchFilterState = {
  sortBy: SortOption;
  showOutOfStock: boolean;
  minPrice: string;
  maxPrice: string;
  excludedTerms: string[];
  productTypes: string[];
  genres: string[];
  formats: string[];
  conditions: string[];
  collectibles: string[];
  languages: string[];
  additional: string[];
};

export const DEFAULT_FILTER_STATE: SearchFilterState = {
  sortBy: "most-popular",
  showOutOfStock: true,
  minPrice: "",
  maxPrice: "",
  excludedTerms: [],
  productTypes: [],
  genres: [],
  formats: [],
  conditions: [],
  collectibles: [],
  languages: [],
  additional: [],
};

export const SORT_LABELS: Record<SortOption, string> = {
  "most-popular": "Most Popular",
  relevance: "Relevance",
  bestsellers: "Bestsellers",
  "title-asc": "Title (A to Z)",
  "title-desc": "Title (Z to A)",
  "pub-newest": "Publication Date (newest)",
  "pub-oldest": "Publication Date (oldest)",
  "price-asc": "Price (Low to High)",
  "price-desc": "Price (High to Low)",
};

const PRODUCT_TYPE_OPTIONS = [
  "Books",
  "Movies & TV",
  "Video Games",
  "Music",
  "Gifts",
];

const GENRE_OPTIONS = [
  "Literature & Fiction",
  "History",
  "Fiction",
  "Literary Criticism & Collections",
  "Literary",
  "Literature",
  "Religion & Spirituality",
  "Religion",
  "Biographies",
  "Science & Math",
  "Biography & History",
  "Biographical",
  "Biographies & History",
  "Arts, Music & Photography",
  "Children's Books",
  "Children's",
  "Science & Technology",
  "Social Sciences",
  "Science",
  "Science & Scientists",
];

const FORMAT_OPTIONS = [
  "Paperback",
  "Hardcover",
  "Mass Market Paperback",
  "Audio CD",
  "Library Binding",
  "DVD",
  "Audio Cassette",
  "Blu-ray",
  "Perfect Paperback",
  "Board book",
  "Comic",
  "Music - CD",
  "Vinyl",
  "4K Ultra HD",
  "Large Print",
];

const CONDITION_OPTIONS = [
  "New",
  "Like New",
  "Very Good",
  "Good",
  "Acceptable",
  "ThriftBooks Deal",
];

const COLLECTIBLE_OPTIONS = [
  "First Editions",
  "Signed Books",
  "All Collectibles",
];

const LANGUAGE_OPTIONS = [
  "English",
  "French",
  "Spanish",
  "Italian",
  "German",
  "Russian",
  "Portuguese",
  "Chinese",
  "Polish",
  "Dutch",
  "Japanese",
  "Turkish",
  "Swedish",
  "Korean",
  "Greek",
];

const ADDITIONAL_OPTIONS = [
  "New Releases",
  "ThriftBooks Deals",
];

const PRICE_PRESETS = [
  { label: "Under $5", min: "", max: "5" },
  { label: "$5 – $10", min: "5", max: "10" },
  { label: "$10 – $20", min: "10", max: "20" },
  { label: "$20+", min: "20", max: "" },
];

function parsePrice(priceStr: string): number {
  return Number.parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 0;
}

function getBookGenres(book: CatalogBook): string[] {
  if (book.genres && book.genres.length > 0) return book.genres;
  const titleLower = `${book.title} ${book.longTitle ?? ""}`.toLowerCase();
  if (titleLower.includes("harry potter")) {
    return ["Literature & Fiction", "Fiction", "Children's Books", "Children's"];
  }
  return ["Literature & Fiction", "Fiction"];
}

export function formatPriceTagLabel(minStr: string, maxStr: string): string | null {
  const minVal = minStr.trim() !== "" ? Number.parseFloat(minStr) : null;
  const maxVal = maxStr.trim() !== "" ? Number.parseFloat(maxStr) : null;
  const hasMin = minVal !== null && !Number.isNaN(minVal);
  const hasMax = maxVal !== null && !Number.isNaN(maxVal);

  if (hasMin && hasMax) return `$${minVal} – $${maxVal}`;
  if (hasMin) return `$${minVal}+`;
  if (hasMax) return `Under $${maxVal}`;
  return null;
}

function getSortableTitle(book: CatalogBook): string {
  return (book.longTitle || book.title || "").trim();
}

function compareTitles(a: CatalogBook, b: CatalogBook): number {
  const titleDiff = getSortableTitle(a).localeCompare(
    getSortableTitle(b),
    undefined,
    { sensitivity: "base", numeric: true },
  );
  if (titleDiff !== 0) return titleDiff;

  return (a.format || "").localeCompare(b.format || "", undefined, {
    sensitivity: "base",
  });
}

export function filterAndSortBooks(
  sourceBooks: CatalogBook[],
  query: string,
  filters: SearchFilterState,
): CatalogBook[] {
  const normalizedQuery = query.trim().toLowerCase();
  const minVal = filters.minPrice.trim() !== "" ? Number.parseFloat(filters.minPrice) : null;
  const maxVal = filters.maxPrice.trim() !== "" ? Number.parseFloat(filters.maxPrice) : null;

  const filtered = sourceBooks.filter((book, idx) => {
    const searchableText = [
      book.title,
      book.longTitle ?? "",
      book.author,
      book.isbn,
      book.format,
      book.condition,
    ]
      .join(" ")
      .toLowerCase();

    if (normalizedQuery && !searchableText.includes(normalizedQuery)) {
      return false;
    }

    if (filters.excludedTerms.length > 0) {
      const hasExcludedWord = filters.excludedTerms.some((term) =>
        searchableText.includes(term.trim().toLowerCase()),
      );
      if (hasExcludedWord) return false;
    }

    const isBookInStock = book.inStock ?? true;
    if (!filters.showOutOfStock && !isBookInStock) {
      return false;
    }

    const price = parsePrice(book.price);
    if (minVal !== null && !Number.isNaN(minVal) && price < minVal) {
      return false;
    }
    if (maxVal !== null && !Number.isNaN(maxVal) && price > maxVal) {
      return false;
    }

    if (filters.productTypes.length > 0) {
      const type = book.productType ?? "Books";
      if (!filters.productTypes.includes(type)) return false;
    }

    if (filters.genres.length > 0) {
      const bookGenres = getBookGenres(book);
      if (!filters.genres.some((g) => bookGenres.includes(g))) return false;
    }

    if (filters.formats.length > 0 && !filters.formats.includes(book.format)) {
      return false;
    }

    if (filters.conditions.length > 0) {
      const matchesDeal =
        filters.conditions.includes("ThriftBooks Deal") &&
        (book.condition === "Good" || book.condition === "Acceptable");
      if (!filters.conditions.includes(book.condition) && !matchesDeal) {
        return false;
      }
    }

    if (filters.collectibles.length > 0) {
      const bookCollectibles = book.collectibles ?? [];
      if (filters.collectibles.includes("All Collectibles")) {
        if (bookCollectibles.length === 0) return false;
      } else if (!filters.collectibles.some((c) => bookCollectibles.includes(c))) {
        return false;
      }
    }

    if (filters.languages.length > 0) {
      const lang = book.language ?? "English";
      if (!filters.languages.includes(lang)) return false;
    }

    if (filters.additional.length > 0) {
      const opts = book.additionalOptions ?? [
        ...(price < 5 ? ["ThriftBooks Deals"] : []),
        ...(idx === 0 ? ["New Releases"] : []),
      ];
      if (!filters.additional.some((opt) => opts.includes(opt))) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case "title-asc":
      sorted.sort((a, b) => compareTitles(a, b));
      break;
    case "title-desc":
      sorted.sort((a, b) => compareTitles(b, a));
      break;
    case "pub-newest":
      sorted.sort((a, b) => (b.pubYear ?? 2020) - (a.pubYear ?? 2020));
      break;
    case "pub-oldest":
      sorted.sort((a, b) => (a.pubYear ?? 1999) - (b.pubYear ?? 1999));
      break;
    case "price-asc":
      sorted.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
      break;
    case "price-desc":
      sorted.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
      break;
    case "bestsellers":
      sorted.reverse();
      break;
    default:
      break;
  }

  return sorted;
}

export function FilterBottomSheet({
  isOpen,
  onClose,
  appliedFilters,
  onApply,
  sourceBooks,
  query,
}: {
  isOpen: boolean;
  onClose: () => void;
  appliedFilters: SearchFilterState;
  onApply: (nextFilters: SearchFilterState) => void;
  sourceBooks: CatalogBook[];
  query: string;
}) {
  const [draft, setDraft] = useState<SearchFilterState>(appliedFilters);
  const [excludeInput, setExcludeInput] = useState("");
  const [openSections, setOpenSections] = useState<Record<AccordionSectionId, boolean>>({
    "out-of-stock": false,
    "price-range": true,
    exclude: false,
    "product-types": false,
    genres: false,
    formats: false,
    conditions: false,
    collectibles: false,
    languages: false,
    additional: false,
  });

  // Draggable handle state
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartYRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(appliedFilters);
    setExcludeInput("");
    setDragOffset(0);
    setIsDragging(false);
    dragStartYRef.current = null;
  }, [isOpen, appliedFilters]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const previewCount = useMemo(
    () => filterAndSortBooks(sourceBooks, query, draft).length,
    [sourceBooks, query, draft],
  );

  if (!isOpen) return null;

  const toggleAccordion = (section: AccordionSectionId) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleArrayField = (
    field:
      | "productTypes"
      | "genres"
      | "formats"
      | "conditions"
      | "collectibles"
      | "languages"
      | "additional",
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleAddExcludeTerm = () => {
    const cleaned = excludeInput.trim();
    if (!cleaned) return;
    setDraft((prev) => {
      const exists = prev.excludedTerms.some(
        (item) => item.toLowerCase() === cleaned.toLowerCase(),
      );
      if (exists) return prev;
      return { ...prev, excludedTerms: [...prev.excludedTerms, cleaned] };
    });
    setExcludeInput("");
  };

  const handleApply = () => {
    const pending = excludeInput.trim();
    const finalExcluded =
      pending &&
      !draft.excludedTerms.some((t) => t.toLowerCase() === pending.toLowerCase())
        ? [...draft.excludedTerms, pending]
        : draft.excludedTerms;

    onApply({ ...draft, sortBy: appliedFilters.sortBy, excludedTerms: finalExcluded });
    onClose();
  };

  const handleReset = () => {
    setDraft({ ...DEFAULT_FILTER_STATE, sortBy: appliedFilters.sortBy });
    setExcludeInput("");
  };

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    setIsDragging(true);
  };

  const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    setDragOffset(Math.max(0, e.clientY - dragStartYRef.current));
  };

  const handleDragEnd = () => {
    if (dragStartYRef.current === null) return;
    dragStartYRef.current = null;
    setIsDragging(false);

    if (dragOffset > 90) {
      onClose();
    } else {
      setDragOffset(0);
    }
  };

  const draftPriceSummary = formatPriceTagLabel(draft.minPrice, draft.maxPrice);

  return (
    <div
      className="bottom-sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Filter books"
      onClick={onClose}
    >
      <div
        className="bottom-sheet-panel"
        style={{
          transform: dragOffset > 0 ? `translateY(${dragOffset}px)` : undefined,
          transition: isDragging ? "none" : "transform 0.22s ease-out",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* DRAGGABLE TOP HANDLE & HEADER */}
        <div
          className="bottom-sheet-drag-zone"
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
        >
          <div className="bottom-sheet-handle" aria-hidden="true" />

          <div className="bottom-sheet-header">
            <button
              type="button"
              className="sheet-clear-link"
              onClick={handleReset}
            >
              Clear
            </button>
            <h2>Filter</h2>
            <button
              type="button"
              className="bottom-sheet-close"
              onClick={onClose}
              aria-label="Close filter sheet"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
        </div>

        {/* SCROLLABLE FILTER ACCORDIONS */}
        <div className="bottom-sheet-content bottom-sheet-content--accordion">
          {/* 1. OUT OF STOCK */}
          <div className="tb-accordion">
            <button
              type="button"
              className="tb-accordion-trigger"
              aria-expanded={openSections["out-of-stock"]}
              onClick={() => toggleAccordion("out-of-stock")}
            >
              <span>Out of Stock</span>
              <div className="tb-accordion-right">
                <span className="tb-accordion-value">
                  {draft.showOutOfStock ? "Show Out Of Stock..." : "Hide Out Of Stock"}
                </span>
                <span
                  className={`tb-chevron ${openSections["out-of-stock"] ? "is-open" : ""}`}
                >
                  <Icon name="chevron" size={18} />
                </span>
              </div>
            </button>
            {openSections["out-of-stock"] && (
              <div className="tb-accordion-body">
                <button
                  type="button"
                  className={`tb-check-row ${draft.showOutOfStock ? "is-selected" : ""}`}
                  onClick={() => setDraft((prev) => ({ ...prev, showOutOfStock: true }))}
                >
                  <span
                    className={`tb-checkbox ${draft.showOutOfStock ? "is-checked" : ""}`}
                  >
                    {draft.showOutOfStock && <Icon name="check" size={14} />}
                  </span>
                  <span>Show Out Of Stock Items</span>
                </button>
                <button
                  type="button"
                  className={`tb-check-row ${!draft.showOutOfStock ? "is-selected" : ""}`}
                  onClick={() => setDraft((prev) => ({ ...prev, showOutOfStock: false }))}
                >
                  <span
                    className={`tb-checkbox ${!draft.showOutOfStock ? "is-checked" : ""}`}
                  >
                    {!draft.showOutOfStock && <Icon name="check" size={14} />}
                  </span>
                  <span>Hide Out Of Stock Items</span>
                </button>
              </div>
            )}
          </div>

          {/* 2. CUSTOMIZABLE PRICE RANGE */}
          <div className="tb-accordion">
            <button
              type="button"
              className="tb-accordion-trigger"
              aria-expanded={openSections["price-range"]}
              onClick={() => toggleAccordion("price-range")}
            >
              <span>Price Range</span>
              <div className="tb-accordion-right">
                {draftPriceSummary && (
                  <span className="tb-accordion-value">{draftPriceSummary}</span>
                )}
                <span
                  className={`tb-chevron ${openSections["price-range"] ? "is-open" : ""}`}
                >
                  <Icon name="chevron" size={18} />
                </span>
              </div>
            </button>
            {openSections["price-range"] && (
              <div className="tb-accordion-body">
                <div className="custom-price-row">
                  <label className="custom-price-field">
                    <span>Min ($)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="0.50"
                      placeholder="0.00"
                      value={draft.minPrice}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, minPrice: e.target.value }))
                      }
                    />
                  </label>
                  <span className="custom-price-dash">to</span>
                  <label className="custom-price-field">
                    <span>Max ($)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="0.50"
                      placeholder="Any"
                      value={draft.maxPrice}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, maxPrice: e.target.value }))
                      }
                    />
                  </label>
                </div>

                <div className="sheet-chip-grid" style={{ marginTop: "10px" }}>
                  {PRICE_PRESETS.map((preset) => {
                    const isActive =
                      draft.minPrice === preset.min && draft.maxPrice === preset.max;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        className={`sheet-chip ${isActive ? "is-selected" : ""}`}
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            minPrice: isActive ? "" : preset.min,
                            maxPrice: isActive ? "" : preset.max,
                          }))
                        }
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 3. EXCLUDE FROM SEARCH */}
          <div className="tb-accordion">
            <button
              type="button"
              className="tb-accordion-trigger"
              aria-expanded={openSections.exclude}
              onClick={() => toggleAccordion("exclude")}
            >
              <span>Exclude from Search</span>
              <div className="tb-accordion-right">
                {draft.excludedTerms.length > 0 && (
                  <span className="tb-accordion-value">
                    {draft.excludedTerms.length} excluded
                  </span>
                )}
                <span className={`tb-chevron ${openSections.exclude ? "is-open" : ""}`}>
                  <Icon name="chevron" size={18} />
                </span>
              </div>
            </button>
            {openSections.exclude && (
              <div className="tb-accordion-body">
                <div className="exclude-input-row">
                  <input
                    type="text"
                    value={excludeInput}
                    onChange={(e) => setExcludeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddExcludeTerm();
                      }
                    }}
                    placeholder="e.g., workbook, abridged, box set"
                    aria-label="Exclude keyword from search"
                  />
                  <button
                    type="button"
                    className="exclude-add-btn"
                    onClick={handleAddExcludeTerm}
                  >
                    Add
                  </button>
                </div>
                {draft.excludedTerms.length > 0 && (
                  <div className="exclude-chips-wrap">
                    {draft.excludedTerms.map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="filter-tag"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            excludedTerms: prev.excludedTerms.filter((item) => item !== term),
                          }))
                        }
                      >
                        <span>"{term}"</span>
                        <Icon name="close" size={13} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 4–10. MULTI-SELECT CHECKBOX ACCORDIONS */}
          <AccordionCheckboxSection
            title="Product Types"
            options={PRODUCT_TYPE_OPTIONS}
            selected={draft.productTypes}
            isOpen={openSections["product-types"]}
            onToggleOpen={() => toggleAccordion("product-types")}
            onToggleOption={(val) => toggleArrayField("productTypes", val)}
          />

          <AccordionCheckboxSection
            title="Genres"
            options={GENRE_OPTIONS}
            selected={draft.genres}
            isOpen={openSections.genres}
            onToggleOpen={() => toggleAccordion("genres")}
            onToggleOption={(val) => toggleArrayField("genres", val)}
          />

          <AccordionCheckboxSection
            title="Formats"
            options={FORMAT_OPTIONS}
            selected={draft.formats}
            isOpen={openSections.formats}
            onToggleOpen={() => toggleAccordion("formats")}
            onToggleOption={(val) => toggleArrayField("formats", val)}
          />

          <AccordionCheckboxSection
            title="Conditions"
            options={CONDITION_OPTIONS}
            selected={draft.conditions}
            isOpen={openSections.conditions}
            onToggleOpen={() => toggleAccordion("conditions")}
            onToggleOption={(val) => toggleArrayField("conditions", val)}
          />

          <AccordionCheckboxSection
            title="Collectibles"
            options={COLLECTIBLE_OPTIONS}
            selected={draft.collectibles}
            isOpen={openSections.collectibles}
            onToggleOpen={() => toggleAccordion("collectibles")}
            onToggleOption={(val) => toggleArrayField("collectibles", val)}
          />

          <AccordionCheckboxSection
            title="Languages"
            options={LANGUAGE_OPTIONS}
            selected={draft.languages}
            isOpen={openSections.languages}
            onToggleOpen={() => toggleAccordion("languages")}
            onToggleOption={(val) => toggleArrayField("languages", val)}
          />

          <AccordionCheckboxSection
            title="Additional Options"
            options={ADDITIONAL_OPTIONS}
            selected={draft.additional}
            isOpen={openSections.additional}
            onToggleOpen={() => toggleAccordion("additional")}
            onToggleOption={(val) => toggleArrayField("additional", val)}
          />
        </div>

        {/* STICKY BOTTOM APPLY BUTTON */}
        <div className="bottom-sheet-footer">
          <button
            type="button"
            className="sheet-apply-btn"
            onClick={handleApply}
          >
            Show {previewCount} {previewCount === 1 ? "Result" : "Results"}
          </button>
        </div>
      </div>
    </div>
  );
}

function AccordionCheckboxSection({
  title,
  options,
  selected,
  isOpen,
  onToggleOpen,
  onToggleOption,
}: {
  title: string;
  options: string[];
  selected: string[];
  isOpen: boolean;
  onToggleOpen: () => void;
  onToggleOption: (value: string) => void;
}) {
  return (
    <div className="tb-accordion">
      <button
        type="button"
        className="tb-accordion-trigger"
        aria-expanded={isOpen}
        onClick={onToggleOpen}
      >
        <span>{title}</span>
        <div className="tb-accordion-right">
          {selected.length > 0 && (
            <span className="tb-accordion-value">
              {selected.length === 1 ? selected[0] : `${selected.length} selected`}
            </span>
          )}
          <span className={`tb-chevron ${isOpen ? "is-open" : ""}`}>
            <Icon name="chevron" size={18} />
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="tb-accordion-body">
          {options.map((option) => {
            const isChecked = selected.includes(option);
            return (
              <button
                key={option}
                type="button"
                className={`tb-check-row ${isChecked ? "is-selected" : ""}`}
                onClick={() => onToggleOption(option)}
              >
                <span className={`tb-checkbox ${isChecked ? "is-checked" : ""}`}>
                  {isChecked && <Icon name="check" size={14} />}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}