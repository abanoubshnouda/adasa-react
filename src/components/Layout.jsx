import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useBlog } from "../lib/BlogContext";
import Footer from "./Footer";
import Navbar from "./Navbar";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function LoadingScreen() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 bg-[#0a0a0a]">
      <div className="w-12 h-12 rounded-full border-2 border-[#262626] border-t-orange-500 animate-spin" />
      <p className="text-neutral-400">جارٍ تحميل المقالات…</p>
    </div>
  );
}

function ErrorScreen({ message, onRetry }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <i className="fa-solid fa-triangle-exclamation text-orange-500 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">
          تعذّر تحميل المقالات
        </h2>
        <p className="text-neutral-400 mb-6">{message}</p>
        <button type="button" onClick={onRetry} className="btn-primary">
          حاول مرة أخرى
        </button>
      </div>
    </div>
  );
}

export default function Layout() {
  const { status, error, reload } = useBlog();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow pt-20">
        {status === "loading" && <LoadingScreen />}
        {status === "error" && <ErrorScreen message={error} onRetry={reload} />}
        {status === "ready" && <Outlet />}
      </main>
      <Footer />
    </div>
  );
}
