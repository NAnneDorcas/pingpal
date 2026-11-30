import { Link } from "react-router";

interface ComingSoonPageProps {
  feature: string;
}

export default function ComingSoonPage({ feature }: ComingSoonPageProps) {
  return (
    <section aria-labelledby="coming-soon-title" className="mx-auto max-w-2xl py-10">
      <p className="mb-3 font-semibold text-primary">PingPal development</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" id="coming-soon-title">
        {feature} is planned for a later milestone
      </h1>
      <p className="mt-4 max-w-prose text-lg leading-7 text-muted-ink">
        This feature is not available yet. PingPal is currently establishing its
        accessible application foundation.
      </p>
      <Link className="button-primary mt-7 inline-flex" to="/">
        Return to home
      </Link>
    </section>
  );
}
