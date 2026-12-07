import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { books, type Book, type View } from "../data/books";

type SortOption = "Most Popular" | "Title: A to Z" | "Price: Low to High" | "Price: High to Low";
type Layout = "list" | "grid";

const sortOptions: SortOption[] = ["Most Popular", "Title: A to Z", "Price: Low to High", "Price: High to Low"];

function priceValue(price: string) {
    return Number(price.replace(/[^\d.]/g, ""));
}

export default function SearchPage({
    onNavigate,
    query,
}: {
    onNavigate: (view: View, query?: string) => void;
    query: string;
}) {
    const [layout, setLayout] = useState<Layout>("list");
    const [sortBy, setSortBy] = useState<SortOption>("Most Popular");
    const [showFilter, setShowFilter] = useState(false);
    const [showOutOfStock, setShowOutOfStock] = useState(false);
    const [selectedGenre, setSelectedGenre] = useState("");
    const [selectedFormat, setSelectedFormat] = useState("");
    const [selectedCondition, setSelectedCondition] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    useEffect(() => {
        if (!showFilter) return;
        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setShowFilter(false);
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [showFilter]);
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matchingBooks = books.filter((book) =>
        [book.title, book.longTitle, book.author, book.isbn]
            .some((value) => value?.toLocaleLowerCase().includes(normalizedQuery)),
    );
    const results = useMemo(() => {
        const filtered = matchingBooks.filter((book) =>
            (showOutOfStock || !book.outOfStock)
            && (!selectedGenre || book.genre === selectedGenre)
            && (!selectedFormat || book.format === selectedFormat)
            && (!selectedCondition || book.condition === selectedCondition)
            && (!maxPrice || priceValue(book.price) <= Number(maxPrice)),
        );
        return [...filtered].sort((a, b) => {
            if (sortBy === "Title: A to Z") return a.title.localeCompare(b.title);
            if (sortBy === "Price: Low to High") return priceValue(a.price) - priceValue(b.price);
            if (sortBy === "Price: High to Low") return priceValue(b.price) - priceValue(a.price);
            return 0;
        });
    }, [matchingBooks, maxPrice, selectedCondition, selectedFormat, selectedGenre, showOutOfStock, sortBy]);
    const activeFilterCount = Number(showOutOfStock) + Number(Boolean(selectedGenre))
        + Number(Boolean(selectedFormat)) + Number(Boolean(selectedCondition)) + Number(Boolean(maxPrice));
    const genres = [...new Set(matchingBooks.map((book) => book.genre).filter((value): value is string => Boolean(value)))];
    const formats = [...new Set(matchingBooks.map((book) => book.format))];
    const conditions = [...new Set(matchingBooks.map((book) => book.condition))];

    const clearFilters = () => {
        setShowOutOfStock(false);
        setSelectedGenre("");
        setSelectedFormat("");
        setSelectedCondition("");
        setMaxPrice("");
    };

    const renderBookDetails = (book: Book) => (
        <>
            <span className="stock-status">{book.outOfStock ? "Out of stock" : "In stock"}</span>
            <h2>{book.longTitle || book.title}</h2>
            <p>by {book.author}</p>
            <p className="isbn">ISBN: {book.isbn}</p>
            <span className="search-result-format">{book.format} · {book.condition}</span>
        </>
    );

    const renderPrice = (book: Book) => (
        <div className="search-result-price">
            <strong>{book.price}</strong>
            <del>{book.list}</del>
            <button className="item-cart" disabled={book.outOfStock} onClick={() => onNavigate("order")}>
                {book.outOfStock ? "Unavailable" : "Add to Cart"}
            </button>
        </div>
    );

    return (
        <>
            <Header onNavigate={onNavigate} showBack />
            <main className="search-results-page">
                <div className="search-results-toolbar">
                    <div className="search-results-heading">
                        <span className="eyebrow">Search results</span>
                        <h1>Books matching “{query}”</h1>
                        <p>{results.length ? `1–${results.length} of ${results.length}` : "0"} {results.length === 1 ? "book" : "books"} found</p>
                    </div>
                    <div className="results-actions">
                        <div className="layout-switch" role="group" aria-label="Choose result layout">
                            <button className={layout === "list" ? "is-active" : ""} onClick={() => setLayout("list")} aria-label="List view" aria-pressed={layout === "list"}>
                                <Icon name="list" size={19} />
                            </button>
                            <button className={layout === "grid" ? "is-active" : ""} onClick={() => setLayout("grid")} aria-label="Grid view" aria-pressed={layout === "grid"}>
                                <Icon name="grid" size={19} />
                            </button>
                        </div>
                        <button className="sort-filter-trigger" onClick={() => setShowFilter((open) => !open)} aria-expanded={showFilter}>
                            Sort &amp; Filter{activeFilterCount ? ` (${activeFilterCount})` : ""}
                            <Icon name="chevron" size={17} />
                        </button>
                    </div>
                </div>
                {(activeFilterCount > 0) && (
                    <div className="active-search-filters" aria-label="Active filters">
                        {showOutOfStock && <button onClick={() => setShowOutOfStock(false)}>Show Out Of Stock Items <span>×</span></button>}
                        {selectedGenre && <button onClick={() => setSelectedGenre("")}>{selectedGenre} <span>×</span></button>}
                        {selectedFormat && <button onClick={() => setSelectedFormat("")}>{selectedFormat} <span>×</span></button>}
                        {selectedCondition && <button onClick={() => setSelectedCondition("")}>{selectedCondition} <span>×</span></button>}
                        {maxPrice && <button onClick={() => setMaxPrice("")}>Up to ${maxPrice} <span>×</span></button>}
                    </div>
                )}
                {showFilter && createPortal(
                    <div className="search-filter-overlay" onClick={() => setShowFilter(false)}>
                        <section
                            className="search-filter-panel"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="filter-panel-title"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="filter-panel-heading">
                                <button onClick={() => setShowFilter(false)}>‹ Back</button>
                                <button onClick={clearFilters}>Clear</button>
                                <h2 id="filter-panel-title">Filter</h2>
                                <span />
                            </div>
                            <div className="filter-panel-content">
                                <label className="filter-row">
                                    <span>Sort By</span>
                                    <select value={sortBy} onChange={(event) => setSortBy(event.target.value as SortOption)}>
                                        {sortOptions.map((option) => <option key={option}>{option}</option>)}
                                    </select>
                                </label>
                                <label className="filter-row filter-checkbox-row">
                                    <span>Out of Stock</span>
                                    <span className="filter-checkbox-control">
                                        <span>Show Out Of Stock Items</span>
                                        <input type="checkbox" checked={showOutOfStock} onChange={(event) => setShowOutOfStock(event.target.checked)} />
                                    </span>
                                </label>
                                <details className="filter-accordion">
                                    <summary>Product Types</summary>
                                    <div className="filter-options"><span>Books</span><span>{matchingBooks.length} results</span></div>
                                </details>
                                <details className="filter-accordion">
                                    <summary>Genres</summary>
                                    <div className="filter-options">
                                        <label><span>All genres</span><input type="radio" name="genre" checked={!selectedGenre} onChange={() => setSelectedGenre("")} /></label>
                                        {genres.map((genre) => <label key={genre}><span>{genre}</span><input type="radio" name="genre" checked={selectedGenre === genre} onChange={() => setSelectedGenre(genre)} /></label>)}
                                    </div>
                                </details>
                                <details className="filter-accordion">
                                    <summary>Formats</summary>
                                    <div className="filter-options">
                                        <label><span>All formats</span><input type="radio" name="format" checked={!selectedFormat} onChange={() => setSelectedFormat("")} /></label>
                                        {formats.map((format) => <label key={format}><span>{format}</span><input type="radio" name="format" checked={selectedFormat === format} onChange={() => setSelectedFormat(format)} /></label>)}
                                    </div>
                                </details>
                                <details className="filter-accordion">
                                    <summary>Conditions</summary>
                                    <div className="filter-options">
                                        <label><span>All conditions</span><input type="radio" name="condition" checked={!selectedCondition} onChange={() => setSelectedCondition("")} /></label>
                                        {conditions.map((condition) => <label key={condition}><span>{condition}</span><input type="radio" name="condition" checked={selectedCondition === condition} onChange={() => setSelectedCondition(condition)} /></label>)}
                                    </div>
                                </details>
                                <details className="filter-accordion"><summary>Collectibles</summary><div className="filter-options"><span>No collectible listings</span></div></details>
                                <details className="filter-accordion"><summary>Languages</summary><div className="filter-options"><span>English</span></div></details>
                                <details className="filter-accordion"><summary>Additional Options</summary><div className="filter-options"><span>Standard editions</span></div></details>
                                <details className="filter-accordion" open>
                                    <summary>Price Range</summary>
                                    <label className="price-filter-input">Maximum price <span>$</span><input type="number" min="0" step="1" placeholder="Any" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} /></label>
                                </details>
                                <details className="filter-accordion"><summary>Exclude</summary><div className="filter-options"><span>No exclusions selected</span></div></details>
                            </div>
                            <div className="filter-panel-footer">
                                <button onClick={clearFilters}>Clear</button>
                                <button className="primary" onClick={() => setShowFilter(false)}>Show {results.length} results</button>
                            </div>
                        </section>
                    </div>,
                    document.body,
                )}
                {results.length ? (
                    <div className={`search-results-list search-results-list--${layout}`}>
                        {results.map((book) => (
                            <article className="search-result-card" key={book.isbn}>
                                <BookCover book={book} className="search-result-cover" />
                                <div className="search-result-details">
                                    {renderBookDetails(book)}
                                </div>
                                {renderPrice(book)}
                            </article>
                        ))}
                    </div>
                ) : (
                    <section className="search-no-results">
                        <Icon name="search" size={30} />
                        <h2>No books found</h2>
                        <p>Try another title, author, or ISBN.</p>
                        <button className="primary" onClick={() => onNavigate("home")}>Browse recommendations</button>
                    </section>
                )}
            </main>
        </>
    );
}
