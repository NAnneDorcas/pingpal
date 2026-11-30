import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-title" className="mx-auto max-w-2xl py-10">
      <p className="mb-3 font-semibold text-primary">Page not found</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" id="not-found-title">
        We could not find that page.
      </h1>
      <p className="mt-4 text-lg leading-7 text-muted-ink">
        The address may be incorrect, or the page may have moved.
      </p>
      <Link className="button-primary mt-7 inline-flex" to="/">
        Return to PingPal
      </Link>
    </section>
  );
}
