import { Link } from "react-router";
import Avatar from "../../../components/Avatar";
import type { DiscoveryPlayer } from "../types";

export default function PlayerCard({ player }: { player: DiscoveryPlayer }) {
  const sports = player.sports
    .map((item) => `${item.sport} · ${item.skillLevel}`)
    .join(" · ");

  return (
    <article className="rounded-xl border border-divider bg-surface p-5">
      <div className="flex items-start gap-4">
        <Avatar displayName={player.display_name} size="medium" />
        <div className="min-w-0">
          <h2 className="text-xl font-bold">
            <Link
              className="rounded text-focus-link underline-offset-4 hover:underline"
              to={`/players/${player.user_id}`}
            >
              {player.display_name}
            </Link>
          </h2>
          <p className="mt-1 text-muted-ink">{player.primary_city}</p>
          {sports && <p className="mt-2 text-sm">{sports}</p>}
        </div>
      </div>
      {player.short_bio && (
        <p className="mt-4 line-clamp-2 leading-6 text-muted-ink">
          {player.short_bio}
        </p>
      )}
      <p className="mt-4 text-sm text-muted-ink">
        Last profile update:{" "}
        {player.updated_at
          ? new Date(player.updated_at).toLocaleDateString()
          : "Not available"}
      </p>
    </article>
  );
}
