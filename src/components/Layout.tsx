import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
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
