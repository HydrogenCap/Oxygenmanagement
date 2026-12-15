import { Link } from "react-router-dom";
import { usePageMeta } from "@/lib/usePageMeta";

const NotFound = () => {
  usePageMeta("Page not found | Oxygen Management Ltd", "That page does not exist.");

  return (
    <div className="container-narrow py-20 md:py-28">
      <h1>Page not found</h1>
      <p className="mt-4 text-lg text-muted-foreground">That page does not exist.</p>
      <p className="mt-6">
        <Link className="link" to="/">
          Back to the home page
        </Link>
      </p>
    </div>
  );
};

export default NotFound;
