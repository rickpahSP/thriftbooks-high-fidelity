import { useEffect, useMemo, useRef, useState } from "react";
import { books, type Book, type View } from "../data/books";
import { useCart } from "../context/CartContext";
import { BookCover } from "./BookCover";

export type IconName =
  | "arrow"
  | "cart"
  | "check"
  | "chevron"
  | "clock"
  | "close"
  | "filter"
  | "gift"
  | "grid"
  | "heart"
  | "list"
  | "menu"
  | "search"
  | "sort"
  | "star";

const RECENT_SEARCHES_KEY = "thriftbooks_recent_searches";
const MAX_RECENT_SEARCHES = 6;
const POPULAR_SEARCHES = ["Harry Potter", "Paperback", "Like New", "Hardcover"];

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="m14.5 5-7 7 7 7" />,
    cart: (
      <>
        <path d="M3 4h2l2.2 10h10.9l2-7H6.1" />
        <circle cx="9" cy="19" r="1" />
        <circle cx="17" cy="19" r="1" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l2.5 1.5" />
      </>
    ),
    close: <path d="M6 6l12 12M18 6 6 18" />,
    filter: (
      <>
        <path d="M4 7h16M7 12h10M10 17h4" />
      </>
    ),
    gift: (
      <>
        <rect x="3" y="10" width="18" height="11" rx="1" />
        <path d="M12 10v11M3 14h18" />
        <path d="M12 10c-3.5 0-6-1.2-6-3.3 0-1.5 1.2-2.7 2.7-2.7 2.1 0 3.3 2.5 3.3 6ZM12 10c3.5 0 6-1.2 6-3.3 0-1.5-1.2-2.7-2.7-2.7-2.1 0-3.3 2.5-3.3 6Z" />
      </>
    ),
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
    heart: (
      <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    list: (
      <>
        <path d="M9 6h11M9 12h11M9 18h11" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    sort: (
      <>
        <path d="M7 4v16M7 4l-3 3M7 4l3 3" />
        <path d="M17 20V4M17 20l-3-3M17 20l3-3" />
      </>
    ),
    star: (
      <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" />
    ),
  };
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="ThriftBooks home">
      <svg
        viewBox="0 0 369 400"
        width="28"
        height="30"
        aria-hidden="true"
        style={{ fill: "#ffffff", stroke: "none" }}
      >
        {/* Left leaning book */}
        <g transform="translate(63, 31) rotate(10.05)">
          <rect x="0" y="0" width="78" height="108" rx="3" />
          <rect x="0" y="121" width="78" height="232" rx="3" />
        </g>

        {/* Center upright book */}
        <g transform="translate(138, 2)">
          <rect x="0" y="0" width="110" height="284" rx="3" />
          <rect x="0" y="297" width="110" height="20" rx="2" />
          <rect x="0" y="330" width="110" height="20" rx="2" />
          <rect x="0" y="363" width="110" height="35" rx="3" />
        </g>

        {/* Right leaning book with notch */}
        <g transform="translate(275, 114) rotate(-8.6)">
          <rect x="0" y="0" width="50" height="46" rx="3" />
          <rect x="24" y="46" width="26" height="22" />
          <rect x="0" y="68" width="50" height="218" rx="3" />
        </g>
      </svg>
      <span>
        thrift<b>books</b>
      </span>
    </button>
  );
}

function loadRecentSearches(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function Header({
  onNavigate,
  showBack = false,
  backView = "home",
  searchQuery = "",
  onSearch,
}: {
  onNavigate: (view: View, book?: Book, query?: string) => void;
  showBack?: boolean;
  backView?: View;
  searchQuery?: string;
  onSearch?: (query: string) => void;
}) {
  const { cartCount } = useCart();
  const [inputValue, setInputValue] = useState(searchQuery);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [recentSearches, setRecentSearches] =
    useState<string[]>(loadRecentSearches);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const saveRecentSearch = (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setRecentSearches((prev) => {
      const updated = [
        cleaned,
        ...prev.filter((item) => item.toLowerCase() !== cleaned.toLowerCase()),
      ].slice(0, MAX_RECENT_SEARCHES);
      try {
        window.localStorage.setItem(
          RECENT_SEARCHES_KEY,
          JSON.stringify(updated),
        );
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  const removeRecentSearch = (term: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((item) => item !== term);
      try {
        window.localStorage.setItem(
          RECENT_SEARCHES_KEY,
          JSON.stringify(updated),
        );
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      window.localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const quickResults = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    if (!q) return [];
    return books
      .filter(
        (book) =>
          book.title.toLowerCase().includes(q) ||
          (book.longTitle && book.longTitle.toLowerCase().includes(q)) ||
          book.author.toLowerCase().includes(q) ||
          book.isbn.toLowerCase().includes(q) ||
          book.format.toLowerCase().includes(q),
      )
      .slice(0, 4);
  }, [inputValue]);

  const executeSearch = (rawTerm: string) => {
    const cleaned = rawTerm.trim();
    setInputValue(cleaned);
    if (cleaned) {
      saveRecentSearch(cleaned);
    }
    setIsSearchOpen(false);
    if (onSearch) {
      onSearch(cleaned);
    } else {
      onNavigate("search", undefined, cleaned);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    executeSearch(inputValue);
  };

  const trimmedQuery = inputValue.trim();

  return (
    <header className="site-header">
      <div className="brand-bar">
        <div className="header-row">
          {showBack ? (
            <button
              className="back-button"
              onClick={() => onNavigate(backView)}
            >
              <Icon name="arrow" />
              Back
            </button>
          ) : (
            <span />
          )}
          <Logo onClick={() => onNavigate("home")} />
          <nav className="header-actions" aria-label="Quick links">
            <button onClick={() => onNavigate("rewards")}>
              <Icon name="gift" />
              <span>Rewards</span>
            </button>
            <button onClick={() => onNavigate("wishlist")}>
              <Icon name="heart" />
              <span>Wish</span>
            </button>
            <button
              className="cart-button"
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              onClick={() => onNavigate("order")}
            >
              <Icon name="cart" />
              <span>Cart</span>
              <b aria-live="polite">{cartCount}</b>
            </button>
            <button
              className="menu-button"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="header-menu-drawer"
              onClick={() => setIsMenuOpen(true)}
            >
              <Icon name="menu" />
              <span>Menu</span>
            </button>
          </nav>
        </div>
      </div>

      <div className="search-row-wrap" ref={searchContainerRef}>
        <form className="search-row" onSubmit={handleSubmit} role="search">
          <label className="search-box">
            <span className="sr-only">Search books</span>
            <input
              type="search"
              value={inputValue}
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                setInputValue(e.target.value);
                setIsSearchOpen(true);
              }}
              placeholder="Search by title, author, or ISBN"
              aria-expanded={isSearchOpen}
              aria-controls="header-search-dropdown"
            />
            {inputValue && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Clear search text"
                onClick={() => {
                  setInputValue("");
                  setIsSearchOpen(true);
                }}
              >
                <Icon name="close" size={16} />
              </button>
            )}
            <button type="submit" aria-label="Search">
              <Icon name="search" />
            </button>
          </label>
          <button type="button" className="scan-button">
            <span className="scan-corners" aria-hidden="true" />
            <span>Scan</span>
          </button>
        </form>

        {isSearchOpen && (
          <div
            id="header-search-dropdown"
            className="quick-search-panel"
            role="region"
            aria-label="Search suggestions"
          >
            {trimmedQuery ? (
              <>
                <div className="qs-section-header">
                  <span>Quick Results</span>
                  <small>{quickResults.length} instant matches</small>
                </div>

                {quickResults.length > 0 ? (
                  <ul className="qs-book-list">
                    {quickResults.map((book) => (
                      <li key={book.isbn}>
                        <button
                          type="button"
                          className="qs-book-item"
                          onClick={() => {
                            saveRecentSearch(trimmedQuery);
                            setIsSearchOpen(false);
                            onNavigate("product", book);
                          }}
                        >
                          <div className="qs-book-cover">
                            <BookCover book={book} />
                          </div>
                          <div className="qs-book-meta">
                            <strong>{book.longTitle || book.title}</strong>
                            <span>by {book.author}</span>
                            <small>
                              {book.format} · {book.condition}
                            </small>
                          </div>
                          <b className="qs-book-price">{book.price}</b>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="qs-empty">
                    No instant matches for "{trimmedQuery}". Tap below to search
                    full catalog.
                  </p>
                )}

                <button
                  type="button"
                  className="qs-view-all-btn"
                  onClick={() => executeSearch(trimmedQuery)}
                >
                  See all results for "{trimmedQuery}" →
                </button>
              </>
            ) : (
              <>
                {recentSearches.length > 0 && (
                  <div className="qs-section">
                    <div className="qs-section-header">
                      <span>Recent Searches</span>
                      <button
                        type="button"
                        className="qs-text-action"
                        onClick={clearRecentSearches}
                      >
                        Clear all
                      </button>
                    </div>
                    <ul className="qs-recent-list">
                      {recentSearches.map((term) => (
                        <li key={term} className="qs-recent-row">
                          <button
                            type="button"
                            className="qs-recent-select"
                            onClick={() => executeSearch(term)}
                          >
                            <Icon name="clock" size={16} />
                            <span>{term}</span>
                          </button>
                          <button
                            type="button"
                            className="qs-recent-remove"
                            aria-label={`Remove ${term} from recent searches`}
                            onClick={() => removeRecentSearch(term)}
                          >
                            <Icon name="close" size={14} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="qs-section">
                  <div className="qs-section-header">
                    <span>Popular Searches</span>
                    <button
                      type="button"
                      className="qs-text-action"
                      onClick={() => executeSearch("")}
                    >
                      Browse all books
                    </button>
                  </div>
                  <div className="qs-popular-chips">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="qs-chip"
                        onClick={() => executeSearch(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {isMenuOpen && (
        <div className="menu-drawer-layer">
          <button
            type="button"
            className="menu-drawer-backdrop"
            aria-label="Close menu"
            onClick={() => setIsMenuOpen(false)}
          />
          <nav
            id="header-menu-drawer"
            className="menu-drawer"
            aria-label="Main menu"
          >
            <div className="menu-drawer-heading">
              <h2>Menu</h2>
              <button
                type="button"
                className="menu-drawer-close"
                aria-label="Close menu"
                onClick={() => setIsMenuOpen(false)}
              >
                <Icon name="close" />
              </button>
            </div>
            <section
              className="menu-drawer-group"
              aria-labelledby="menu-browse-books"
            >
              <h3 id="menu-browse-books">Browse books</h3>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("children");
                }}
              >
                Children's Books
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("search", undefined, "Teen books");
                }}
              >
                Teen
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("search", undefined, "Fiction");
                }}
              >
                Fiction
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("search", undefined, "Self-Help");
                }}
              >
                Self-Help
              </button>
            </section>
            <section
              className="menu-drawer-group"
              aria-labelledby="menu-offers"
            >
              <h3 id="menu-offers">Offers</h3>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("rewards");
                }}
              >
                Rewards
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("benefits");
                }}
              >
                Member benefits
              </button>
            </section>
            <section
              className="menu-drawer-group"
              aria-labelledby="menu-account-help"
            >
              <h3 id="menu-account-help">Account and help</h3>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("wishlist");
                }}
              >
                Wish list
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("order");
                }}
              >
                Orders
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onNavigate("benefits");
                }}
              >
                Help and FAQs
              </button>
            </section>
          </nav>
        </div>
      )}
    </header>
  );
}
