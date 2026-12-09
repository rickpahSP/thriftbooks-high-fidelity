import { useEffect, useMemo, useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { useCart } from "../context/CartContext";
import { books, type Book, type View } from "../data/books";

const formats = [
  "Hardcover",
  "Paperback",
  "Mass Market Paperback",
  "Library Binding",
] as const;

const conditions = [
  "Like New",
  "Very Good",
  "Good",
  "Acceptable",
  "New",
] as const;

// Price matrix: [Format][Condition]
const priceByFormatAndCondition: Record<string, Record<string, number>> = {
  Hardcover: {
    Acceptable: 14.89,
    Good: 17.49,
    "Very Good": 20.09,
    "Like New": 22.69,
    New: 26.99,
  },
  Paperback: {
    Acceptable: 3.79,
    Good: 4.49,
    "Very Good": 8.59,
    "Like New": 11.29,
    New: 13.87,
  },
  "Mass Market Paperback": {
    Acceptable: 4.99,
    Good: 5.89,
    "Very Good": 6.79,
    "Like New": 7.69,
    New: 9.99,
  },
  "Library Binding": {
    Acceptable: 30.99,
    Good: 36.49,
    "Very Good": 41.99,
    "Like New": 47.49,
    New: 54.99,
  },
};

function getFormattedPrice(fmt: string, cond: string, fallback = "$4.49"): string {
  const amount = priceByFormatAndCondition[fmt]?.[cond];
  return amount !== undefined ? `$${amount.toFixed(2)}` : fallback;
}

const conditionMedia: Record<
  string,
  {
    image: string;
    heading: string;
    description: string;
    caption: string;
  }
> = {
  New: {
    image: "./assets/HPSS(LikeNew).png",
    heading: "Brand-new copy",
    description:
      "A brand-new, unused, unread copy in perfect condition with crisp corners and an uncreased spine.",
    caption: "New / Mint condition · Unread copy with crisp corners & uncreased spine",
  },
  "Like New": {
    image: "./assets/HPSS(LikeNew).png",
    heading: "Like New copy",
    description:
      "An apparently unread copy in excellent condition. Dust cover is intact and pages are clean and unmarked.",
    caption: "Like New condition · Sharp corners, uncreased spine & clean pages",
  },
  "Very Good": {
    image: "./assets/HPSS(VeryGood).png",
    heading: "Very Good copy",
    description:
      "A copy that has been read, but remains in excellent condition. Faint spine creasing with clean, unmarred pages.",
    caption: "Very Good condition · Light vertical spine crease & clean unmarked pages",
  },
  Good: {
    image: "./assets/HPSS(AverageUsed).png",
    heading: "Ex-library copy (Good)",
    description:
      "A copy that has been read, but remains in clean condition. All pages and covers are intact. The spine may show signs of wear.",
    caption: "Good / Ex-library condition · Intact pages, spine creases & library barcode label",
  },
  Acceptable: {
    image: "./assets/HPSS(Acceptable).png",
    heading: "Reading copy (Acceptable)",
    description:
      "A readable copy with all pages intact. Shows heavy wear including cover tape reinforcement, creased spine, and margin notes.",
    caption: "Acceptable condition · Heavy reading wear, cover edge tape & margin notes",
  },
};

export default function ProductPage({
  book,
  onNavigate,
}: {
  book: Book;
  onNavigate: (view: View, book?: Book) => void;
}) {
  const { addToCart } = useCart();
  const [showPicker, setShowPicker] = useState(false);
  const [showConditionInfo, setShowConditionInfo] = useState(false);
  const [format, setFormat] = useState(book.format || "Paperback");
  const [condition, setCondition] = useState(book.condition || "Good");
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  // Photo gallery & lightbox state
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  // Bottom section states
  const [showFullOverview, setShowFullOverview] = useState(true);
  const [activeTab, setActiveTab] = useState<"details" | "reviews" | "awards">("details");
  const [helpfulCounts, setHelpfulCounts] = useState<{ [key: number]: number }>({ 0: 0, 1: 0 });

  // Sync format & condition when navigating back from EditionsPage or clicking another book
  useEffect(() => {
    setFormat(book.format || "Paperback");
    setCondition(book.condition || "Good");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [book.isbn, book.format, book.condition]);

  // Reset lightbox slide if condition changes while open
  useEffect(() => {
    setPhotoIndex(null);
  }, [condition]);

  const activeConditionInfo = conditionMedia[condition] ?? conditionMedia.Good;

  // Only show the main publisher cover + the currently selected condition's photo
  const gallerySlides = useMemo(
    () => [
      {
        id: "front-cover",
        label: "Publisher Cover Art",
        caption: `${book.longTitle || book.title} · ${format}`,
        src: book.cover,
      },
      {
        id: `selected-condition-${condition}`,
        label: `${condition} Condition Copy`,
        caption: activeConditionInfo.caption,
        src: activeConditionInfo.image,
      },
    ],
    [activeConditionInfo, book.cover, book.longTitle, book.title, condition, format],
  );

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (photoIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPhotoIndex(null);
      } else if (event.key === "ArrowLeft") {
        setPhotoIndex((prev) =>
          prev === null ? null : (prev - 1 + gallerySlides.length) % gallerySlides.length,
        );
      } else if (event.key === "ArrowRight") {
        setPhotoIndex((prev) => (prev === null ? null : (prev + 1) % gallerySlides.length));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [photoIndex, gallerySlides.length]);

  const prevPhoto = () =>
    setPhotoIndex((prev) =>
      prev === null ? 0 : (prev - 1 + gallerySlides.length) % gallerySlides.length,
    );

  const nextPhoto = () =>
    setPhotoIndex((prev) => (prev === null ? 0 : (prev + 1) % gallerySlides.length));

  const selectedPrice = useMemo(() => {
    if (book.condition === condition && book.format === format && book.price) {
      return book.price;
    }
    return getFormattedPrice(format, condition, book.price);
  }, [book.condition, book.format, book.price, condition, format]);

  const totalPrice = useMemo(() => {
    const unitPrice = Number.parseFloat(selectedPrice.replace(/[^0-9.]/g, "")) || 0;
    return `$${(unitPrice * qty).toFixed(2)}`;
  }, [selectedPrice, qty]);

  const otherBooks = useMemo(() => {
    const filtered = books.filter((b) => b.isbn !== book.isbn);
    return filtered.length > 0 ? filtered : books;
  }, [book.isbn]);

  const frequentlyBoughtBooks = otherBooks.slice(0, 2);
  const recommendedBooks =
    otherBooks.slice(2, 4).length >= 2 ? otherBooks.slice(2, 4) : otherBooks.slice(0, 2);

  const handleHelpful = (index: number) => {
    setHelpfulCounts((prev) => ({
      ...prev,
      [index]: (prev[index] || 0) + 1,
    }));
  };

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="product-page">
        <section className="points-banner">
          <strong>Get 2x points on all new books!</strong>
          <button>Learn More</button>
        </section>

        {/* FLOATING / STICKY PURCHASE ACTION BAR */}
        <div className="sticky-product-bar" role="region" aria-label="Purchase actions">
          <div className="sticky-links-row">
            <button type="button" onClick={() => onNavigate("collectibles", book)}>
              Collectibles from $19.00
            </button>
            <button type="button" onClick={() => onNavigate("editions", book)}>
              See All 4 Editions from $3.79
            </button>
          </div>

          <div className="sticky-main-row">
            <div className="sticky-qty-stepper" role="group" aria-label="Quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              >
                −
              </button>
              <span aria-live="polite">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={qty >= 10}
                onClick={() => setQty((prev) => Math.min(10, prev + 1))}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="sticky-add-cart"
              onClick={() => {
                addToCart({ ...book, format, condition, price: selectedPrice }, qty);
                onNavigate("order");
              }}
            >
              Add to Cart · {totalPrice}
            </button>

            <button
              type="button"
              className={`sticky-wishlist-btn ${wishlisted ? "is-saved" : ""}`}
              aria-label={wishlisted ? "Saved to Wish List" : "Add to Wish List"}
              title="Wish List"
              onClick={() => {
                setWishlisted((prev) => !prev);
                onNavigate("wishlist");
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill={wishlisted ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
        </div>

        <section className="product-card">
          <button
            type="button"
            className="cover-zoom-trigger"
            onClick={() => setPhotoIndex(0)}
            aria-label="View book cover photo"
          >
            <BookCover book={book} className="product-cover" />
            <span className="zoom-badge">Cover</span>
          </button>

          <div>
            <h1>{book.longTitle || book.title}</h1>
            <p className="subtitle">(Book #1 in the Harry Potter Series)</p>
            <p className="author">By {book.author}</p>
            <p className="stock-alert">Almost Gone, Only 1 Left!</p>
            <p className="main-price">
              {selectedPrice} <span>{condition}</span>
            </p>
            <p className="meta">Scholastic {format.toLowerCase()} edition · 1999</p>
            <p className="meta">ISBN {book.isbn}</p>
            <p className="rating">3.5 out of 5 · 27 reviews</p>
          </div>
        </section>

        <section className="product-block">
          <p className="block-title">Select Format</p>
          <button className="selection-line" onClick={() => setShowPicker(true)}>
            <span>
              {format} · {selectedPrice}
              <small>ISBN {book.isbn}</small>
            </span>
            <Icon name="chevron" size={18} />
          </button>
        </section>

        <section className="product-block">
          <p className="block-title">
            Select Condition <button onClick={() => setShowConditionInfo(true)}>Learn more</button>
          </p>
          <button className="selection-line" onClick={() => setShowPicker(true)}>
            <span>Condition: {condition + " " + selectedPrice}</span>
            <Icon name="chevron" size={18} />
          </button>
        </section>

        <section className="copy-card">
          <button
            type="button"
            className="copy-photo copy-photo--clickable"
            onClick={() => setPhotoIndex(1)}
            aria-label={`Inspect ${condition} condition copy photo`}
          >
            <div className="collectible-cover-wrap">
              <img
                src={activeConditionInfo.image}
                alt={`${book.title} in ${condition} condition`}
                className="copy-photo-cover"
              />
              <span className="zoom-badge">{condition}</span>
            </div>
            <small>Tap photo to enlarge {condition} condition copy</small>
          </button>
          <h2>{activeConditionInfo.heading}</h2>
          <p>{activeConditionInfo.description}</p>
          <p className="copy-tag">Showing photo for {condition} condition</p>
        </section>

        <section className="selection-summary">
          <strong>Your selection</strong>
          <p>
            {format} · {condition} · ISBN {book.isbn} · Qty {qty} · {totalPrice}
          </p>
        </section>

        {/* BOOK OVERVIEW */}
        <section className="overview-section">
          <h2>Book Overview</h2>
          <p>
            {showFullOverview
              ? "Harry Potter has never been the star of a Quidditch team, scoring points while riding a broom far above the ground. He knows no spells, has never helped to hatch a dragon, and has never worn a cloak of invisibility. All he knows is a miserable life with the Dursleys, his horrible aunt and uncle, and their son Dudley."
              : "Harry Potter has never been the star of a Quidditch team, scoring points while riding a broom far above the ground. He knows no spells and has never helped to hatch a dragon."}
          </p>
          <button
            type="button"
            className="overview-toggle"
            onClick={() => setShowFullOverview((prev) => !prev)}
          >
            {showFullOverview ? "Show Less" : "Read Full Overview"}
          </button>

          <div className="overview-tabs-box">
            <div className="overview-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "details"}
                className={activeTab === "details" ? "active" : ""}
                onClick={() => setActiveTab("details")}
              >
                Edition Details
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "reviews"}
                className={activeTab === "reviews" ? "active" : ""}
                onClick={() => setActiveTab("reviews")}
              >
                Professional Reviews
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "awards"}
                className={activeTab === "awards" ? "active" : ""}
                onClick={() => setActiveTab("awards")}
              >
                Awards
              </button>
            </div>

            <div className="overview-tab-panel">
              {activeTab === "details" && (
                <dl className="edition-specs">
                  <div>
                    <dt>Format:</dt>
                    <dd>{format}</dd>
                  </div>
                  <div>
                    <dt>Language:</dt>
                    <dd>English</dd>
                  </div>
                  <div>
                    <dt>ISBN:</dt>
                    <dd>{book.isbn}</dd>
                  </div>
                  <div>
                    <dt>Publication year:</dt>
                    <dd>1999</dd>
                  </div>
                </dl>
              )}

              {activeTab === "reviews" && (
                <div className="tab-text-content">
                  <p>
                    <strong>Publishers Weekly:</strong> "A thoroughly enchanting debut that weaves
                    humor, suspense, and heart into an unforgettable boarding-school fantasy."
                  </p>
                </div>
              )}

              {activeTab === "awards" && (
                <div className="tab-text-content">
                  <ul className="awards-list">
                    <li>Nestlé Smarties Book Prize (Gold Medal)</li>
                    <li>British Book Award for Children's Book of the Year</li>
                    <li>ALA Notable Book for Children</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CUSTOMER REVIEWS */}
        <section className="review-box-section">
          <div className="review-title">
            <h2>Customer Reviews</h2>
            <a href="#write-review" onClick={(e) => e.preventDefault()}>
              Write a Review
            </a>
          </div>

          <div className="rating-summary-row">
            <span className="rating-badge">
              <span className="wireframe-box-icon" aria-hidden="true">
                ☒
              </span>{" "}
              3.5 out of 5
            </span>
            <span className="rating-counts">323 customer ratings · 27 reviews</span>
          </div>

          <article className="review-item">
            <h3>
              <span className="wireframe-box-icon" aria-hidden="true">
                ☒
              </span>{" "}
              4 out of 5 &nbsp; Got it
            </h3>
            <p className="review-meta">
              By Aliyah W · March 24, 2025{" "}
              <span className="verified-badge">Verified Purchase</span>
            </p>
            <p className="review-body">Received Philosopher's Stone</p>
            <div className="review-actions">
              <button type="button" onClick={() => handleHelpful(0)}>
                <span className="wireframe-box-icon" aria-hidden="true">
                  ⊞
                </span>{" "}
                Helpful ({helpfulCounts[0]})
              </button>
              <button type="button">
                <span className="wireframe-box-icon" aria-hidden="true">
                  ⊞
                </span>{" "}
                Report
              </button>
            </div>
          </article>

          <article className="review-item">
            <h3>
              <span className="wireframe-box-icon" aria-hidden="true">
                ☒
              </span>{" "}
              5 out of 5 &nbsp; i LOVE harry potter
            </h3>
            <p className="review-meta">
              By munirah · March 16, 2025{" "}
              <span className="verified-badge">Verified Purchase</span>
            </p>
            <p className="review-body">
              i’ve watched and rewatched all of the harry potter movies so i was very excited to
              make this purchase. the book overall is good no writing in it, it’s a bit dirty but
              nothing i can’t handle. overall the book is in good condition just missing the dust
              cover as mentioned.
            </p>
            <div className="review-actions">
              <button type="button" onClick={() => handleHelpful(1)}>
                <span className="wireframe-box-icon" aria-hidden="true">
                  ⊞
                </span>{" "}
                Helpful ({helpfulCounts[1]})
              </button>
              <button type="button">
                <span className="wireframe-box-icon" aria-hidden="true">
                  ⊞
                </span>{" "}
                Report
              </button>
            </div>
          </article>
        </section>

        {/* EXPLORE MORE */}
        <section className="explore-more-section">
          <h2>Explore More</h2>
          <div className="frequently-bought-list">
            {frequentlyBoughtBooks.map((item) => (
              <button
                key={item.isbn}
                type="button"
                className="frequently-bought-card"
                onClick={() => onNavigate("product", item)}
              >
                <div className="fb-cover-wrap">
                  <BookCover book={item} />
                </div>
                <div className="fb-info">
                  <strong>Frequently bought together</strong>
                  <span>{item.longTitle || item.title}</span>
                  <b>from: {item.price}</b>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* YOU MIGHT ALSO ENJOY */}
        <section className="also-enjoy-section">
          <h2>You Might Also Enjoy</h2>
          <div className="also-enjoy-grid">
            {recommendedBooks.map((item) => (
              <button
                key={item.isbn}
                type="button"
                className="also-enjoy-card"
                onClick={() => onNavigate("product", item)}
              >
                <div className="ae-cover-wrap">
                  <BookCover book={item} />
                </div>
                <div className="ae-info">
                  <strong>{item.longTitle || item.title}</strong>
                  <span>{item.author}</span>
                  <b>from: {item.price}</b>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* PHOTO GALLERY SLIDER LIGHTBOX */}
      {photoIndex !== null && (
        <section
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Book photo gallery"
          onClick={() => setPhotoIndex(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <span>
                {photoIndex + 1} of {gallerySlides.length} · {gallerySlides[photoIndex].label}
              </span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setPhotoIndex(null)}
                aria-label="Close gallery"
              >
                ✕
              </button>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--prev"
                onClick={prevPhoto}
                aria-label="Previous photo"
              >
                ‹
              </button>

              <div className="lightbox-image-frame">
                <img
                  src={gallerySlides[photoIndex].src}
                  alt={gallerySlides[photoIndex].label}
                />
              </div>

              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--next"
                onClick={nextPhoto}
                aria-label="Next photo"
              >
                ›
              </button>
            </div>

            <p className="lightbox-caption">{gallerySlides[photoIndex].caption}</p>

            <div className="lightbox-dots" role="tablist" aria-label="Select photo">
              {gallerySlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={photoIndex === index}
                  aria-label={slide.label}
                  className={photoIndex === index ? "active" : ""}
                  onClick={() => setPhotoIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {showPicker && (
        <section className="picker-overlay" role="dialog" aria-modal="true">
          <div className="picker-card">
            <div className="picker-header">
              <span />
              <button onClick={() => setShowPicker(false)}>Done</button>
            </div>
            <div className="picker-content">
              <h3>Select Format</h3>
              <p>Compare prices in {condition} condition.</p>
              <div className="picker-grid">
                {formats.map((formatName) => (
                  <button
                    key={formatName}
                    className={format === formatName ? "is-selected" : ""}
                    onClick={() => setFormat(formatName)}
                  >
                    <strong>{formatName}</strong>
                    <span>{getFormattedPrice(formatName, condition)}</span>
                  </button>
                ))}
              </div>

              <h3>Select Condition</h3>
              <p>
                Compare {format} prices ·{" "}
                <button onClick={() => setShowConditionInfo(true)}>Learn more</button>
              </p>
              <div className="picker-grid picker-grid--conditions">
                {conditions.map((conditionName) => (
                  <button
                    key={conditionName}
                    className={condition === conditionName ? "is-selected" : ""}
                    onClick={() => setCondition(conditionName)}
                  >
                    <strong>{conditionName}</strong>
                    <span>{getFormattedPrice(format, conditionName)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {showConditionInfo && (
        <section
          className="condition-info-modal"
          role="dialog"
          aria-modal="true"
          aria-label="About Our Conditions"
        >
          <div className="condition-info-panel">
            <button
              className="condition-info-close"
              onClick={() => setShowConditionInfo(false)}
              aria-label="Close"
            >
              <span aria-hidden="true">X</span>
            </button>

            <h2>About Our Conditions</h2>

            <article className="condition-info-highlight">
              <strong>Selected grade: {condition}</strong>
              <p>{activeConditionInfo.description}</p>
            </article>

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
              pages and covers are intact. The spine may show signs of wear. Pages can include
              limited notes and highlighting, and the copy can include "from the library of" labels
              or previous owner inscriptions.
            </p>
            <p>
              <strong>Acceptable/Fair:</strong> A readable copy. All pages are intact, and the cover
              is intact although the dust cover may be missing. Pages may include considerable notes
              in pen or highlighter, but the notes will not obscure the text.
            </p>
            <p>
              <strong>ThriftBooks Deal:</strong> Items with a deal tag are rated as being Acceptable
              or Good as defined above.
            </p>
            <p>
              When purchasing a used item, we cannot guarantee it will come with all original
              accompanying content such as toys, necklaces, CDs, access codes or other bonus items.
              Cover art images are stock photos unless otherwise specified.
            </p>
          </div>
        </section>
      )}
    </>
  );
}