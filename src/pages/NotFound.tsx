import Seo from "../components/ui/Seo";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="section flex min-h-[70vh] items-center justify-center text-center">
      <div className="container-px mx-auto max-w-md">
      <Seo
        title="Page Not Found"
        description="That page does not exist. Browse our services, work or get in touch."
        path="/404"
      />
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">404</p>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Page not found.</h1>
        <p className="mt-3 text-ondark">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
