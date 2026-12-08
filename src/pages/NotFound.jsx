import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="not-found"><p className="eyebrow">404 — PAGE NOT FOUND</p><h1>Well, this is<br /><span>awkward.</span></h1><p>The page you're looking for doesn't exist.</p><Link to="/" className="button button-dark">Back to home</Link></section>;
}