import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { legacyDevelopmentRedirects } from "./lib/developments";

const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Developments = lazy(() => import("./pages/Developments"));
const Development = lazy(() => import("./pages/Development"));
const Expertise = lazy(() => import("./pages/Expertise"));
const Investment = lazy(() => import("./pages/Investment"));
const Construction = lazy(() => import("./pages/Construction"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/developments" element={<Developments />} />
        {legacyDevelopmentRedirects.map(([from, to]) => (
          <Route
            key={from}
            path={`/developments/${from}`}
            element={<Navigate to={`/developments/${to}`} replace />}
          />
        ))}
        <Route path="/developments/:slug" element={<Development />} />
        <Route path="/expertise" element={<Expertise />} />
        <Route path="/investment" element={<Investment />} />
        <Route path="/construction" element={<Construction />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Navigate to="/expertise" replace />} />
        <Route path="/case-studies" element={<Navigate to="/developments" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
