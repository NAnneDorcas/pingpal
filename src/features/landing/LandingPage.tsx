import { Link } from "react-router";

const cities = ["Tallinn", "Riga", "Vilnius", "Helsinki"];

const sportGroups = [
  {
    title: "Table Tennis",
    detail: "Find a local table tennis partner",
  },
  {
    title: "Tennis and Badminton",
    detail: "Choose your sport and self-described level",
  },
  {
    title: "Padel and Pickleball",
    detail: "Meet recreational players nearby",
  },
];

export default function LandingPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <section
        aria-labelledby="landing-title"
        className="grid items-center gap-10 py-4 md:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] md:py-10"
      >
        <div>
          <p className="mb-4 font-semibold text-primary">
            Racket sports, closer to home
          </p>
          <h1
            className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
            id="landing-title"
          >
            Find your next playing partner.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-ink">
            Local recreational players. Your sport. A compatible, self-described
            level.
          </p>
          <p className="mt-4 text-base font-medium text-ink">
            {cities.join(" · ")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className="button-primary" to="/players">
              Explore players
            </Link>
            <Link className="button-secondary" to="/register">
              Join PingPal
            </Link>
          </div>
        </div>
        <aside
          aria-label="About PingPal"
          className="rounded-2xl border border-divider bg-surface p-6 shadow-sm sm:p-8"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-primary">
            Built around how you play
          </p>
          <p className="mt-4 text-xl font-semibold leading-8">
            A clearer way to find someone for a game in your city and sport.
          </p>
          <p className="mt-4 leading-7 text-muted-ink">
            PingPal is being built with private one-to-one messaging and
            optional, player-controlled public contact details.
          </p>
        </aside>
      </section>

      <section aria-labelledby="sports-title">
        <div className="mb-6 max-w-2xl">
          <p className="font-semibold text-primary">Made for recreational play</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" id="sports-title">
            Play the way you like
          </h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {sportGroups.map((group) => (
            <li
              className="rounded-xl border border-divider bg-surface p-6"
              key={group.title}
            >
              <h3 className="text-lg font-bold">{group.title}</h3>
              <p className="mt-2 leading-6 text-muted-ink">{group.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-6 text-muted-ink">
          Supported sports: Table Tennis, Tennis, Badminton, Padel, and Pickleball.
          Skill levels are self-described: Beginner, Intermediate, and Advanced.
        </p>
      </section>

      <section
        aria-labelledby="coming-title"
        className="rounded-2xl bg-primary px-6 py-8 text-white sm:px-9 sm:py-10"
      >
        <h2 className="text-xl font-bold sm:text-2xl" id="coming-title">
          A better way to find a game is on its way.
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-white/90">
          Player discovery, accounts, and private messaging are planned for later
          milestones. No player listings or account features are available yet.
        </p>
      </section>
    </div>
  );
}
