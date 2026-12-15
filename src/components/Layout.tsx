import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.slice(1));
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView();
  return true;
}

const Layout = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash && scrollToHash(hash)) return;

    window.scrollTo(0, 0);
    if (!hash) return;

    let cancelled = false;
    const started = performance.now();
    const attempt = () => {
      if (cancelled) return;
      if (scrollToHash(hash) || performance.now() - started > 2000) return;
      requestAnimationFrame(attempt);
    };
    requestAnimationFrame(attempt);
    return () => {
      cancelled = true;
    };
  }, [pathname, hash, key]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-card focus:px-4 focus:py-3 focus:text-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content" className="flex-1 pt-16">
        <Suspense
          fallback={
            <div className="container-narrow py-24 text-muted-foreground" role="status">
              Loading
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
