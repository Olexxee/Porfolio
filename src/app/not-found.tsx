import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 / Not found</p>
      <h1>This page is not here.</h1>
      <p>The address may have changed, or the project may not be part of the selected work.</p>
      <Link className="back-link" href="/"><span aria-hidden="true">←</span> Return to the portfolio</Link>
    </main>
  );
}
