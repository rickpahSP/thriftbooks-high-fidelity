import { useEffect, useState } from "react";
import { CartProvider, useCart } from "./context/CartContext";
import { primaryBook, type Book, type View } from "./data/books";
import type { OrderReceipt } from "./data/order";
import CollectiblesPage from "./pages/CollectiblesPage";
import BenefitsPage from "./pages/BenefitsPage";
import EditionsPage from "./pages/EditionsPage";
import ChildrenPage from "./pages/ChildrenPage";
import CategoryPage from "./pages/CategoryPage";
import HomePage from "./pages/HomePage";
import OrderPage from "./pages/OrderPage";
import ProductPage from "./pages/ProductPage";
import RewardsPage from "./pages/RewardsPage";
import SearchPage from "./pages/SearchPage";
import TopicPage from "./pages/TopicPage";
import SuccessPage from "./pages/SuccessPage";
import WishListPage from "./pages/WishListPage";

const views: View[] = [
  "home",
  "children",
  "topic",
  "category",
  "search",
  "product",
  "collectibles",
  "editions",
  "rewards",
  "benefits",
  "wishlist",
  "order",
  "success",
];

function getViewFromUrl(): View {
  const requestedView = new URLSearchParams(window.location.search).get("view");
  return views.includes(requestedView as View)
    ? (requestedView as View)
    : "home";
}

function getQueryFromUrl(): string {
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

function AppContent() {
  const [view, setView] = useState<View>(getViewFromUrl);
  const [searchQuery, setSearchQuery] = useState<string>(getQueryFromUrl);
  const [selectedBook, setSelectedBook] = useState<Book>(primaryBook);
  const [lastOrder, setLastOrder] = useState<OrderReceipt | null>(null);
  const { setCartItems } = useCart();

  useEffect(() => {
    const handlePopState = () => {
      setView(getViewFromUrl());
      setSearchQuery(getQueryFromUrl());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigate(nextView: View, book?: Book, nextQuery?: string) {
    if (book) {
      setSelectedBook(book);
    }
    const url = new URL(window.location.href);
    url.searchParams.set("view", nextView);
    if (typeof nextQuery === "string") {
      setSearchQuery(nextQuery);
      if (nextQuery) {
        url.searchParams.set("q", nextQuery);
      } else {
        url.searchParams.delete("q");
      }
    }
    window.history.pushState({}, "", url);
    setView(nextView);
  }

  function handleSearch(nextQuery: string) {
    navigate("search", undefined, nextQuery);
  }

  function completeOrder(receipt: OrderReceipt) {
    setLastOrder(receipt);
    setCartItems([]);
    navigate("success");
  }

  return (
    <div className="app-shell">
      {
        {
          home: <HomePage onNavigate={navigate} />,
          children: <ChildrenPage onNavigate={navigate} />,
          topic: (
            <TopicPage
              onNavigate={navigate}
              category={searchQuery || "Children's Books"}
            />
          ),
          category: (
            <CategoryPage
              onNavigate={navigate}
              category={searchQuery || "Teen"}
            />
          ),
          search: (
            <SearchPage
              onNavigate={navigate}
              query={searchQuery}
              onSearch={handleSearch}
            />
          ),
          product: <ProductPage onNavigate={navigate} book={selectedBook} />,
          collectibles: (
            <CollectiblesPage onNavigate={navigate} book={selectedBook} />
          ),
          editions: <EditionsPage onNavigate={navigate} />,
          rewards: <RewardsPage onNavigate={navigate} />,
          benefits: <BenefitsPage onNavigate={navigate} />,
          wishlist: <WishListPage onNavigate={navigate} />,
          order: <OrderPage onNavigate={navigate} onComplete={completeOrder} />,
          success: <SuccessPage onNavigate={navigate} receipt={lastOrder} />,
        }[view]
      }
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
