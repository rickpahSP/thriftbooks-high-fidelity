import type { Book, View } from "../data/books";
import { useCart } from "../context/CartContext";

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
  onNavigate: (view: View, book?: Book) => void;
  showBack?: boolean;
}) {
  const { cartCount } = useCart();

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
            <button
              className="cart-button"
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              onClick={() => onNavigate("order")}
            >
              <Icon name="cart" />
              <span>Cart</span>
              <b aria-live="polite">{cartCount}</b>
            </button>
            <button className="menu-button" aria-label="Open menu">
              <Icon name="menu" />
              <span>Menu</span>
            </button>
          </nav>
        </div>
      </div>
      <div className="search-row">
        <label className="search-box">
          <span className="sr-only">Search books</span>
          <input placeholder="Search by title, author, or ISBN" />
          <button aria-label="Search">
            <Icon name="search" />
          </button>
        </label>
        <button className="scan-button">
          <span className="scan-corners" aria-hidden="true" />
          <span>Scan</span>
        </button>
      </div>
    </header>
  );
}