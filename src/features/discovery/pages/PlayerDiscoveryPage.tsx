import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import {
  searchPublicPlayers,
} from "../api/discovery";
import DiscoveryFilters from "../components/DiscoveryFilters";
import PlayerCard from "../components/PlayerCard";
import type { DiscoveryFilters as FilterState, DiscoveryPlayer } from "../types";

function readArray(params: URLSearchParams, key: string): string[] {
  return params.get(key)?.split(",").filter(Boolean) ?? [];
}

function readFilters(params: URLSearchParams): FilterState {
  return {
    search: params.get("q") ?? "",
    cities: readArray(params, "city"),
    sports: readArray(params, "sport"),
    skills: readArray(params, "skill"),
  };
}

export default function PlayerDiscoveryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(() =>
    readFilters(searchParams),
  );
  const [players, setPlayers] = useState<DiscoveryPlayer[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const hasFilters = useMemo(
    () =>
      Boolean(filters.search.trim()) ||
      filters.cities.length > 0 ||
      filters.sports.length > 0 ||
      filters.skills.length > 0,
    [filters],
  );

  function writeUrl(next: FilterState) {
    const nextParams = new URLSearchParams();
    if (next.search.trim()) nextParams.set("q", next.search.trim());
    if (next.cities.length) nextParams.set("city", next.cities.join(","));
    if (next.sports.length) nextParams.set("sport", next.sports.join(","));
    if (next.skills.length) nextParams.set("skill", next.skills.join(","));
    setSearchParams(nextParams);
  }

  function updateFilters(next: FilterState) {
    setLoading(true);
    setError("");
    setFilters(next);
    writeUrl(next);
  }

  function resetFilters() {
    const empty = { search: "", cities: [], sports: [], skills: [] };
    setLoading(true);
    setError("");
    setFilters(empty);
    setSearchParams({});
  }

  useEffect(() => {
    let active = true;
    const timeout = window.setTimeout(() => {
      void searchPublicPlayers(filters, 0).then((result) => {
        if (!active) return;
        setPlayers(result.players);
        setTotalCount(result.totalCount);
        setLoading(false);
      }).catch((reason) => {
        if (!active) return;
        setPlayers([]);
        setTotalCount(0);
        setError(reason instanceof Error ? reason.message : "Search failed.");
        setLoading(false);
      });
    }, 200);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [filters]);

  async function loadMore() {
    if (loadingMore || players.length >= totalCount) return;
    setLoadingMore(true);
    setError("");
    try {
      const result = await searchPublicPlayers(filters, players.length);
      setPlayers((current) => [...current, ...result.players]);
      setTotalCount(result.totalCount);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Search failed.");
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="font-semibold text-primary">Discover players</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Find a player
        </h1>
        <p className="mt-3 max-w-2xl text-muted-ink">
          Search fictional public profiles by city, sport and self-described skill level.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <DiscoveryFilters
          filters={filters}
          onChange={updateFilters}
          onReset={resetFilters}
        />

        <section aria-busy={loading} aria-labelledby="player-results-heading">
          <div className="flex min-h-11 items-center justify-between gap-4">
            <h2 className="text-xl font-bold" id="player-results-heading">
              Players
            </h2>
            {!loading && !error && (
              <p aria-live="polite" className="text-sm text-muted-ink">
                {totalCount} {totalCount === 1 ? "match" : "matches"}
                {players.length > 0 ? ` · showing ${players.length}` : ""}
              </p>
            )}
          </div>

          {loading && (
            <div aria-label="Loading players" role="status" className="mt-4 grid gap-4 md:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div className="h-44 animate-pulse rounded-xl border border-divider bg-surface" key={item} />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="mt-4 rounded-xl border border-error/30 bg-surface p-6" role="alert">
              <h3 className="font-bold text-error">Search unavailable</h3>
              <p className="mt-2 text-muted-ink">
                The public player search could not be loaded.
              </p>
              <button
                className="button-secondary mt-4"
                onClick={() => setFilters({ ...filters })}
                type="button"
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && players.length === 0 && (
            <div className="mt-4 rounded-xl border border-divider bg-surface p-8 text-center">
              <h3 className="text-xl font-bold">No matches</h3>
              <p className="mt-2 text-muted-ink">
                Try another search or reset the filters.
              </p>
              {hasFilters && (
                <button className="button-primary mt-5" onClick={resetFilters} type="button">
                  Reset filters
                </button>
              )}
            </div>
          )}

          {!loading && !error && players.length > 0 && (
            <>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {players.map((player) => (
                  <PlayerCard key={player.user_id} player={player} />
                ))}
              </div>
              {players.length < totalCount && (
                <button
                  className="button-secondary mt-6 w-full"
                  disabled={loadingMore}
                  onClick={() => void loadMore()}
                  type="button"
                >
                  {loadingMore ? "Loading more..." : "Load more"}
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
