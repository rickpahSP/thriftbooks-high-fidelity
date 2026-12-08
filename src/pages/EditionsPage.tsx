import { useMemo, useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { books, primaryBook, type Book, type View } from "../data/books";

const conditionNotes: Record<string, string> = {
  "Like New":
    "An apparently unread copy in excellent condition. Dust cover is intact and pages are clean.",
  "Very Good":
    "A copy that has been read, but remains in excellent condition. Pages are unmarred.",
  Good: "All pages and covers are intact. Expect possible spine wear, light notes, highlighting, or library labels.",
  Acceptable:
    "A readable copy. All pages and cover are intact, though dust cover may be missing and pages may have notes.",
};

const conditionMultipliers: Record<string, number> = {
  Acceptable: 0.85,
  Good: 1,
  "Very Good": 1.15,
  "Like New": 1.3,
};

function parsePrice(priceStr: string): number {
  return Number.parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 4.49;
}

function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export default function EditionsPage({
  onNavigate,
}: {
  onNavigate: (view: View, book?: Book) => void;
}) {
  const [formatFilter, setFormatFilter] = useState("All formats");
  const [sortBy, setSortBy] = useState("Featured");
  const [selectedConditions, setSelectedConditions] = useState<Record<string, string>>({});
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});
  const [showConditionInfo, setShowConditionInfo] = useState(false);

  const baseEditions = useMemo(() => books.slice(0, 4), []);

  const getConditionForBook = (book: Book) =>
    selectedConditions[book.isbn] ?? book.condition ?? "Good";

  const getPriceForBook = (book: Book) => {
    const cond = getConditionForBook(book);
    const base = parsePrice(book.price);
    const multiplier = conditionMultipliers[cond] ?? 1;
    return base * multiplier;
  };

  const displayedEditions = useMemo(() => {
    const filtered =
      formatFilter === "All formats"
        ? baseEditions
        : baseEditions.filter((book) => book.format === formatFilter);

    const sorted = [...filtered];
    if (sortBy === "Lowest price") {
      sorted.sort((a, b) => getPriceForBook(a) - getPriceForBook(b));
    } else if (sortBy === "Highest price") {
      sorted.sort((a, b) => getPriceForBook(b) - getPriceForBook(a));
    }
    return sorted;
  }, [baseEditions, formatFilter, sortBy, selectedConditions]);

  const toggleDetails = (isbn: string) => {
    setExpandedDetails((prev) => ({ ...prev, [isbn]: !prev[isbn] }));
  };

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="editions-page">
        <button
          type="button"
          className="subpage-back"
          onClick={() => onNavigate("product", primaryBook)}
        >
          Back to Title Page
        </button>

        <h1>All Formats &amp; Editions</h1>

        <section className="edition-filters">
          <label>
            <span>Format</span>
            <select value={formatFilter} onChange={(e) => setFormatFilter(e.target.value)}>
              <option value="All formats">All formats</option>
              <option value="Hardcover">Hardcover</option>
              <option value="Paperback">Paperback</option>
              <option value="Mass Market Paperback">Mass Market Paperback</option>
              <option value="Library Binding">Library Binding</option>
            </select>
          </label>
          <label>
            <span>Sort by</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="Featured">Featured</option>
              <option value="Lowest price">Lowest price</option>
              <option value="Highest price">Highest price</option>
            </select>
          </label>
        </section>

        <p className="edition-count">
          {displayedEditions.length}{" "}
          {displayedEditions.length === 1 ? "edition" : "editions"} · Prices reflect the selected
          condition
        </p>

        {displayedEditions.map((book) => {
          const currentCondition = getConditionForBook(book);
          const basePrice = parsePrice(book.price);
          const currentPriceFormatted = formatPrice(getPriceForBook(book));
          const isDetailsOpen = Boolean(expandedDetails[book.isbn]);

          return (
            <article className="edition-card" key={book.isbn}>
              <div className="edition-head">
                <BookCover book={book} />
                <div>
                  <h2>{book.longTitle || book.title}</h2>
                  <p>
                    {book.format} · 2020
                    <br />
                    ISBN {book.isbn}
                  </p>
                </div>
              </div>

              <label className="edition-condition">
                <span>Condition for {book.longTitle || book.title}</span>
                <select
                  value={currentCondition}
                  onChange={(e) =>
                    setSelectedConditions((prev) => ({
                      ...prev,
                      [book.isbn]: e.target.value,
                    }))
                  }
                >
                  <option value="Good">
                    Good · {formatPrice(basePrice * conditionMultipliers.Good)}
                  </option>
                  <option value="Very Good">
                    Very Good · {formatPrice(basePrice * conditionMultipliers["Very Good"])}
                  </option>
                  <option value="Like New">
                    Like New · {formatPrice(basePrice * conditionMultipliers["Like New"])}
                  </option>
                  <option value="Acceptable">
                    Acceptable · {formatPrice(basePrice * conditionMultipliers.Acceptable)}
                  </option>
                </select>
              </label>

              <section className="condition-note">
                <strong>{currentCondition}:</strong> {conditionNotes[currentCondition]}
                <button type="button" onClick={() => setShowConditionInfo(true)}>
                  Compare all conditions
                </button>
              </section>

              <button
                type="button"
                className="details-toggle"
                aria-expanded={isDetailsOpen}
                onClick={() => toggleDetails(book.isbn)}
              >
                <span
                  style={{
                    display: "inline-flex",
                    transform: isDetailsOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.15s",
                  }}
                >
                  <Icon name="chevron" size={18} />
                </span>
                {isDetailsOpen ? "Less details" : "More details"}
              </button>

              {isDetailsOpen && (
                <dl className="collectible-details" style={{ marginTop: "8px" }}>
                  <div>
                    <dt>Publisher</dt>
                    <dd>Scholastic Inc.</dd>
                  </div>
                  <div>
                    <dt>Language</dt>
                    <dd>English</dd>
                  </div>
                  <div>
                    <dt>Pages</dt>
                    <dd>320 pages</dd>
                  </div>
                  <div>
                    <dt>List Price</dt>
                    <dd>{book.list}</dd>
                  </div>
                </dl>
              )}

              <button
                type="button"
                className="add-cart"
                onClick={() =>
                  onNavigate("product", {
                    ...book,
                    condition: currentCondition,
                    price: currentPriceFormatted,
                  })
                }
              >
                Choose this edition · {currentPriceFormatted}
              </button>
            </article>
          );
        })}

        <button
          type="button"
          className="ask-copy"
          onClick={() => onNavigate("product", primaryBook)}
        >
          Back to main edition
        </button>
      </main>

      {showConditionInfo && (
        <section
          className="condition-info-modal"
          role="dialog"
          aria-modal="true"
          aria-label="About Our Conditions"
        >
          <div className="condition-info-panel">
            <button
              type="button"
              className="condition-info-close"
              onClick={() => setShowConditionInfo(false)}
              aria-label="Close"
            >
              X
            </button>

            <h2>About Our Conditions</h2>

            <p>
              <strong>New:</strong> A brand-new, unused, unread copy in perfect condition.
            </p>
            <p>
              <strong>Like New:</strong> An apparently unread copy in excellent condition. The dust
              cover is intact, and the pages are clean and not marred by notes or folds of any kind.
            </p>
            <p>
              <strong>Very Good:</strong> A copy that has been read, but remains in excellent
              condition. May have writing on the inside cover but pages are unmarred.
            </p>
            <p>
              <strong>Good:</strong> A copy that has been read, but remains in clean condition. All
              pages and covers are intact. The spine may show signs of wear.
            </p>
            <p>
              <strong>Acceptable/Fair:</strong> A readable copy. All pages are intact, and the cover
              is intact although the dust cover may be missing.
            </p>
          </div>
        </section>
      )}
    </>
  );
}