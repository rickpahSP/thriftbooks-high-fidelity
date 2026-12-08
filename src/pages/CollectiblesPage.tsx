import { useEffect, useMemo, useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import type { Book, View } from "../data/books";

const collectibleCopies = [
  {
    id: "book-club",
    tabLabel: "Book Club Edition",
    title: "Book Club Edition",
    format: "Hardcover",
    isbn: "978059025340X",
    price: "$29.00",
    condition: "Very Good",
    conditionSummary: "Previously read, with unmarked pages. There may be writing inside the cover.",
    details: {
      "Dust jacket": "Minor edge wear",
      Boards: "Light wear to red boards",
      Binding: "Tight binding",
      Pages: "No markings noted",
    },
  },
  {
    id: "readers-hc",
    tabLabel: "Reader's Hardcover",
    title: "First American Trade Hardcover",
    format: "Hardcover",
    isbn: "9780590353403",
    price: "$42.50",
    condition: "Like New",
    conditionSummary: "Clean, tight copy with bright cover boards and minimal shelf wear.",
    details: {
      "Dust jacket": "Crisp, unclipped jacket in protective sleeve",
      Boards: "Clean purple & red boards with sharp corners",
      Binding: "Square, unread spine",
      Pages: "Clean and bright throughout",
    },
  },
] as const;

type DetailTag = "Dust jacket" | "Boards" | "Binding" | "Pages";

const tagFilters: Record<DetailTag, string> = {
  "Dust jacket": "none",
  Boards: "contrast(1.06) saturate(0.9)",
  Binding: "sepia(0.16) contrast(1.03)",
  Pages: "brightness(1.05) contrast(0.96)",
};

export default function CollectiblesPage({
  onNavigate,
  book,
}: {
  onNavigate: (view: View, book?: Book) => void;
  book: Book;
}) {
  const [selectedCopyIndex, setSelectedCopyIndex] = useState(0);
  const [selectedTag, setSelectedTag] = useState<DetailTag>("Dust jacket");
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [showFullOverview, setShowFullOverview] = useState(false);
  const [showAskModal, setShowAskModal] = useState(false);
  const [questionText, setQuestionText] = useState("");
  const [questionSent, setQuestionSent] = useState(false);

  const activeCopy = collectibleCopies[selectedCopyIndex];
  const tags: DetailTag[] = ["Dust jacket", "Boards", "Binding", "Pages"];

  const gallerySlides = useMemo(
    () =>
      tags.map((tag) => ({
        id: tag.toLowerCase().replace(/\s+/g, "-"),
        tag,
        label: `Exact-Copy Inspection: ${tag}`,
        caption: `${tag}: ${activeCopy.details[tag]}`,
        src: book.cover,
        filter: tagFilters[tag],
      })),
    [activeCopy, book.cover],
  );

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (photoIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPhotoIndex(null);
      } else if (event.key === "ArrowLeft") {
        setPhotoIndex((prev) => {
          if (prev === null) return null;
          const next = (prev - 1 + gallerySlides.length) % gallerySlides.length;
          setSelectedTag(tags[next]);
          return next;
        });
      } else if (event.key === "ArrowRight") {
        setPhotoIndex((prev) => {
          if (prev === null) return null;
          const next = (prev + 1) % gallerySlides.length;
          setSelectedTag(tags[next]);
          return next;
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [photoIndex, gallerySlides.length]);

  const openGalleryAtCurrentTag = () => {
    const startIndex = Math.max(0, tags.indexOf(selectedTag));
    setPhotoIndex(startIndex);
  };

  const prevPhoto = () =>
    setPhotoIndex((prev) => {
      const current = prev ?? 0;
      const next = (current - 1 + gallerySlides.length) % gallerySlides.length;
      setSelectedTag(tags[next]);
      return next;
    });

  const nextPhoto = () =>
    setPhotoIndex((prev) => {
      const current = prev ?? 0;
      const next = (current + 1) % gallerySlides.length;
      setSelectedTag(tags[next]);
      return next;
    });

  const handleOpenAskModal = () => {
    setQuestionSent(false);
    setQuestionText("");
    setShowAskModal(true);
  };

  const handleSendQuestion = (event: React.FormEvent) => {
    event.preventDefault();
    if (!questionText.trim()) return;
    setQuestionSent(true);
  };

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="collectibles-page">
        <button className="subpage-back" onClick={() => onNavigate("product", book)}>
          Back to Title Page
        </button>

        <h1>
          Collectibles: {book.title} ({collectibleCopies.length} available)
        </h1>

        <section className="collectible-card">
          <div className="collectible-topline" role="tablist" aria-label="Collectible editions">
            {collectibleCopies.map((copy, index) => (
              <button
                key={copy.id}
                type="button"
                role="tab"
                aria-selected={selectedCopyIndex === index}
                className={selectedCopyIndex === index ? "active" : ""}
                onClick={() => setSelectedCopyIndex(index)}
              >
                {copy.tabLabel}
              </button>
            ))}
          </div>

          <h2>{activeCopy.title}</h2>
          <p>
            {activeCopy.format} · ISBN {activeCopy.isbn} · {activeCopy.price}
          </p>

          <article>
            <strong>Condition: {activeCopy.condition}</strong>
            <p>{activeCopy.conditionSummary}</p>
          </article>

          <button
            type="button"
            className="collectible-photo collectible-photo--clickable"
            onClick={openGalleryAtCurrentTag}
            aria-label={`Open ${selectedTag} inspection photo gallery`}
          >
            <div className="collectible-cover-wrap">
              <BookCover book={book} />
              <span className="zoom-badge">
                {tags.indexOf(selectedTag) + 1} / {tags.length}
              </span>
            </div>
            <span>
              Exact-copy photo ({selectedTag}): {activeCopy.details[selectedTag]}
            </span>
            <small>Tap photo to inspect all {tags.length} angles</small>
          </button>

          <div className="collectible-tags" role="group" aria-label="Inspect copy details">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={selectedTag === tag ? "active" : ""}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <dl className="collectible-details">
            {tags.map((tag) => (
              <div key={tag}>
                <dt>{tag}</dt>
                <dd>{activeCopy.details[tag]}</dd>
              </div>
            ))}
          </dl>

          <section className="overview-section">
            <h3>Book Overview</h3>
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
          </section>

          <button
            type="button"
            className="add-cart"
            onClick={() =>
              onNavigate("order", {
                ...book,
                longTitle: `${book.title} (${activeCopy.title})`,
                isbn: activeCopy.isbn,
                price: activeCopy.price,
                format: activeCopy.format,
                condition: activeCopy.condition,
              })
            }
          >
            Add to Cart · {activeCopy.price}
          </button>
          <button type="button" className="ask-copy" onClick={handleOpenAskModal}>
            Ask about this copy
          </button>
        </section>
      </main>

      {/* PHOTO GALLERY SLIDER LIGHTBOX */}
      {photoIndex !== null && (
        <section
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Collectible photo gallery"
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
                  style={{ filter: gallerySlides[photoIndex].filter }}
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

            <div className="lightbox-dots" role="tablist" aria-label="Select inspection photo">
              {gallerySlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={photoIndex === index}
                  aria-label={slide.label}
                  className={photoIndex === index ? "active" : ""}
                  onClick={() => {
                    setPhotoIndex(index);
                    setSelectedTag(tags[index]);
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {showAskModal && (
        <section
          className="condition-info-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Ask about this collectible copy"
        >
          <div className="condition-info-panel">
            <button
              type="button"
              className="condition-info-close"
              onClick={() => setShowAskModal(false)}
              aria-label="Close"
            >
              X
            </button>

            <h2>Ask About This Copy</h2>
            <p>
              <strong>{activeCopy.title}</strong> · ISBN {activeCopy.isbn}
            </p>

            {questionSent ? (
              <article className="condition-info-highlight" style={{ marginTop: "14px" }}>
                <strong>Inquiry sent!</strong>
                <p>
                  Our collectibles specialist has received your question about this copy and will
                  reply within 1 business day.
                </p>
              </article>
            ) : (
              <form onSubmit={handleSendQuestion} className="ask-copy-form">
                <label htmlFor="copy-question">What would you like to know?</label>
                <textarea
                  id="copy-question"
                  rows={4}
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Ask about printing edition, dust jacket wear, inscriptions, or request extra photos..."
                  required
                />
                <button type="submit" className="add-cart">
                  Send Question
                </button>
              </form>
            )}
          </div>
        </section>
      )}
    </>
  );
}