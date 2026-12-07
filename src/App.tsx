import { useEffect, useState } from "react";
import { primaryBook, type Book, type View } from "./data/books";
import CollectiblesPage from "./pages/CollectiblesPage";
import EditionsPage from "./pages/EditionsPage";
import HomePage from "./pages/HomePage";
import OrderPage from "./pages/OrderPage";
import ProductPage from "./pages/ProductPage";
import RewardsPage from "./pages/RewardsPage";
import SuccessPage from "./pages/SuccessPage";
import WishListPage from "./pages/WishListPage";

<<<<<<< HEAD
const views: View[] = [
  "home",
  "product",
  "collectibles",
  "editions",
  "rewards",
  "wishlist",
  "order",
  "success",
];
=======
const views: View[] = ["home", "rewards", "wishlist", "order", "success"];
>>>>>>> parent of 53ea23d (added search page, quick search result and bottom sheet sort and filter)

function getViewFromUrl(): View {
  const requestedView = new URLSearchParams(window.location.search).get("view");
  return views.includes(requestedView as View) ? (requestedView as View) : "home";
}

export default function App() {
  const [view, setView] = useState<View>(getViewFromUrl);
  const [selectedBook, setSelectedBook] = useState<Book>(primaryBook);

  useEffect(() => {
    const handlePopState = () => setView(getViewFromUrl());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

<<<<<<< HEAD
  function navigate(nextView: View, book?: Book) {
    if (book) {
      setSelectedBook(book);
    }
=======
  function navigate(nextView: View) {
>>>>>>> parent of 53ea23d (added search page, quick search result and bottom sheet sort and filter)
    const url = new URL(window.location.href);
    url.searchParams.set("view", nextView);
    window.history.pushState({}, "", url);
    setView(nextView);
  }

  return (
    <div className="app-shell">
      {
        {
          home: <HomePage onNavigate={navigate} />,
          product: <ProductPage onNavigate={navigate} book={selectedBook} />,
          collectibles: <CollectiblesPage onNavigate={navigate} book={selectedBook} />,
          editions: <EditionsPage onNavigate={navigate} />,
          rewards: <RewardsPage onNavigate={navigate} />,
          wishlist: <WishListPage onNavigate={navigate} />,
          order: <OrderPage onNavigate={navigate} />,
          success: <SuccessPage onNavigate={navigate} />,
        }[view]
      }
    </div>
  );
}
