import { useEffect, useState } from "react";
import type { View } from "./data/books";
import HomePage from "./pages/HomePage";
import OrderPage from "./pages/OrderPage";
import RewardsPage from "./pages/RewardsPage";
import SuccessPage from "./pages/SuccessPage";
import WishListPage from "./pages/WishListPage";
import SearchPage from "./pages/SearchPage";

const views: View[] = ["home", "rewards", "wishlist", "order", "success", "search"];

function getViewFromUrl(): View {
  const requestedView = new URLSearchParams(window.location.search).get("view");
  return views.includes(requestedView as View) ? (requestedView as View) : "home";
}

export default function App() {
  const [view, setView] = useState<View>(getViewFromUrl);

  useEffect(() => {
    const handlePopState = () => setView(getViewFromUrl());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigate(nextView: View, query?: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("view", nextView);
    if (query !== undefined) url.searchParams.set("q", query);
    else if (nextView !== "search") url.searchParams.delete("q");
    window.history.pushState({}, "", url);
    setView(nextView);
  }

  return (
    <div className="app-shell">
      {
        {
          home: <HomePage onNavigate={navigate} />,
          rewards: <RewardsPage onNavigate={navigate} />,
          wishlist: <WishListPage onNavigate={navigate} />,
          order: <OrderPage onNavigate={navigate} />,
          success: <SuccessPage onNavigate={navigate} />,
          search: <SearchPage onNavigate={navigate} query={new URLSearchParams(window.location.search).get("q") ?? ""} />,
        }[view]
      }
    </div>
  );
}
