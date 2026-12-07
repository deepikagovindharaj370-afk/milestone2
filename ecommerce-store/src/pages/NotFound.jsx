import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page-shell not-found">
      <p className="eyebrow">404 ERROR</p>
      <h1>Page not found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      <Link className="button button-primary" to="/">Return home</Link>
    </main>
  );
}