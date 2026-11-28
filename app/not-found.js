import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="error-number" aria-hidden="true">
        404
      </div>
      <p
        className="eyebrow"
        style={{ justifyContent: "center", marginTop: 16 }}
      >
        A MISSING THREAD
      </p>
      <h1>This page could not be found.</h1>
      <p>
        We could not find that order in the book.
        <br />
        Head back to the workroom to find the right one.
      </p>
      <Link className="button primary" href="/orders">
        Back to the order book <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
