import { useMemo, useState } from "react";
import { BookCover } from "./BookCover";
import { books, type Book } from "../data/books";
import type { View } from "../data/books";

const RECENT_SEARCHES_KEY = "thriftbooks-recent-searches";

function readRecentSearches(): string[] {
  try {
    const stored = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string").slice(0, 5)
      : [];
  } catch {
    return [];
  }
}

type IconName =
  | "arrow"
  | "cart"
  | "check"
  | "chevron"
  | "grid"
  | "heart"
  | "list"
  | "menu"
  | "search"
  | "star";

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
    star: (
      <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" />
    ),
  };
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="ThriftBooks home">
      <svg viewBox="0 0 40 34" aria-hidden="true">
        <path d="M20 29C15 20 9 16 3 16V4c7 0 13 3 17 9 4-6 10-9 17-9v12c-6 0-12 4-17 13Z" />
        <path d="M20 13v16" />
      </svg>
      <span>
        <b>Thrift</b>Books
      </span>
    </button>
  );
}

export function Header({
  onNavigate,
  showBack = false,
}: {
  onNavigate: (view: View, query?: string) => void;
  showBack?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState(readRecentSearches);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matchingBooks = useMemo(() => {
    if (!normalizedQuery) return [];
    return books.filter((book) =>
      [book.title, book.longTitle, book.author, book.isbn]
        .some((value) => value?.toLocaleLowerCase().includes(normalizedQuery)),
    ).slice(0, 5);
  }, [normalizedQuery]);

  const rememberSearch = (search: string) => {
    const cleanedSearch = search.trim();
    if (!cleanedSearch) return;
    const updatedSearches = [
      cleanedSearch,
      ...recentSearches.filter((item) => item.toLocaleLowerCase() !== cleanedSearch.toLocaleLowerCase()),
    ].slice(0, 5);
    setRecentSearches(updatedSearches);
    try {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updatedSearches));
    } catch {
      // Search still works when browser storage is unavailable.
    }
  };

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;
    rememberSearch(query);
    setIsSearchOpen(false);
    onNavigate("search", query.trim());
  };

  const selectBook = (book: Book) => {
    setQuery(book.title);
    rememberSearch(book.title);
    setIsSearchOpen(false);
    onNavigate("search", book.title);
  };

  const selectRecentSearch = (search: string) => {
    setQuery(search);
    rememberSearch(search);
    setIsSearchOpen(false);
    onNavigate("search", search);
  };

  const removeRecentSearch = (search: string) => {
    const updatedSearches = recentSearches.filter((item) => item !== search);
    setRecentSearches(updatedSearches);
    try {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updatedSearches));
    } catch {
      // The in-memory list remains usable when browser storage is unavailable.
    }
  };

  return (
    <header className="site-header">
      <div className="brand-bar">
        <div className="header-row">
          {showBack ? (
            <button className="back-button" onClick={() => onNavigate("home")}>
              <Icon name="arrow" />
              Back
            </button>
          ) : (
            <span />
          )}
          <Logo onClick={() => onNavigate("home")} />
          <nav className="header-actions" aria-label="Quick links">
            <button onClick={() => onNavigate("rewards")}>
              <Icon name="star" />
              <span>Rewards</span>
            </button>
            <button onClick={() => onNavigate("wishlist")}>
              <Icon name="heart" />
              <span>Wish</span>
            </button>
            <button className="cart-button" onClick={() => onNavigate("order")}>
              <Icon name="cart" />
              <span>Cart</span>
              <b>2</b>
            </button>
            <button className="menu-button" aria-label="Open menu">
              <Icon name="menu" />
              <span>Menu</span>
            </button>
          </nav>
        </div>
      </div>
      <div className="search-row">
        <div
          className="search-area"
          onFocus={() => setIsSearchOpen(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsSearchOpen(false);
            }
          }}
        >
          <form className="search-box" role="search" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="book-search">Search books</label>
            <input
              id="book-search"
              type="text"
              placeholder="Search by title, author, or ISBN"
              value={query}
              autoComplete="off"
              aria-autocomplete="list"
              aria-expanded={isSearchOpen}
              aria-controls="book-search-suggestions"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setIsSearchOpen(false);
              }}
            />
            {query && (
              <button
                className="search-clear"
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
              >
                <span aria-hidden="true">×</span>
              </button>
            )}
            <button type="submit" aria-label="Search">
              <Icon name="search" />
            </button>
          </form>
          {isSearchOpen && (
            <div className="search-dropdown" id="book-search-suggestions">
              {normalizedQuery ? (
                <>
                  <p className="search-dropdown-heading">Quick results</p>
                  {matchingBooks.length ? (
                    <ul className="search-suggestions">
                      {matchingBooks.map((book) => (
                        <li key={book.isbn}>
                          <button type="button" className="book-suggestion" onClick={() => selectBook(book)}>
                            <BookCover book={book} className="suggestion-cover" />
                            <span className="suggestion-copy">
                              <strong>{book.title}</strong>
                              <span>{book.author}</span>
                            </span>
                            <span className="suggestion-price">{book.price}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="search-empty">No quick matches. Press Enter to save this search.</p>
                  )}
                </>
              ) : (
                <>
                  <div className="recent-search-heading">
                    <p className="search-dropdown-heading">Recent searches</p>
                    {recentSearches.length > 0 && (
                      <button
                        type="button"
                        className="clear-recent-button"
                        onClick={() => {
                          setRecentSearches([]);
                          try {
                            window.localStorage.removeItem(RECENT_SEARCHES_KEY);
                          } catch {
                            // Clearing the in-memory list still works when browser storage is unavailable.
                          }
                        }}
                      >
                        Clear all
                      </button>
                    )}
                  </div>
                  {recentSearches.length ? (
                    <ul className="recent-search-list">
                      {recentSearches.map((search) => (
                        <li key={search}>
                          <button type="button" className="recent-search-item" onClick={() => selectRecentSearch(search)}>
                            <Icon name="search" size={17} />
                            <span>{search}</span>
                          </button>
                          <button
                            type="button"
                            className="remove-recent-button"
                            aria-label={`Remove ${search} from recent searches`}
                            onClick={() => removeRecentSearch(search)}
                          >
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="search-empty">Your recent searches will appear here.</p>
                  )}
                </>
              )}
            </div>
          )}
        </div>
        <button className="scan-button">
          <span className="scan-corners" aria-hidden="true" />
          <span>Scan</span>
        </button>
      </div>
    </header>
  );
}