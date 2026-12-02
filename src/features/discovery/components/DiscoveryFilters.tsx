import {
  discoveryCities,
  discoverySkills,
  discoverySports,
} from "../discoveryValidation";
import type { DiscoveryFilters } from "../types";

interface Props {
  filters: DiscoveryFilters;
  onChange: (filters: DiscoveryFilters) => void;
  onReset: () => void;
}

function toggleValue(values: string[], value: string): string[] {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

export default function DiscoveryFilters({
  filters,
  onChange,
  onReset,
}: Props) {
  return (
    <aside
      aria-label="Discovery filters"
      className="rounded-xl border border-divider bg-surface p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">Filters</h2>
        <button
          className="rounded text-focus-link underline-offset-4 hover:underline"
          onClick={onReset}
          type="button"
        >
          Reset
        </button>
      </div>

      <label className="mt-5 block font-semibold" htmlFor="display-name-search">
        Search display name
      </label>
      <input
        className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3"
        id="display-name-search"
        type="search"
        value={filters.search}
        onChange={(event) =>
          onChange({ ...filters, search: event.target.value })
        }
      />

      <fieldset className="mt-5">
        <legend className="font-semibold">City</legend>
        <div className="mt-2 grid gap-2">
          {discoveryCities.map((city) => (
            <label className="flex min-h-11 items-center gap-3" key={city}>
              <input
                checked={filters.cities.includes(city)}
                className="h-5 w-5"
                type="checkbox"
                onChange={() =>
                  onChange({
                    ...filters,
                    cities: toggleValue(filters.cities, city),
                  })
                }
              />
              {city}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="font-semibold">Sport</legend>
        <div className="mt-2 grid gap-2">
          {discoverySports.map((sport) => (
            <label className="flex min-h-11 items-center gap-3" key={sport}>
              <input
                checked={filters.sports.includes(sport)}
                className="h-5 w-5"
                type="checkbox"
                onChange={() =>
                  onChange({
                    ...filters,
                    sports: toggleValue(filters.sports, sport),
                  })
                }
              />
              {sport}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="font-semibold">Skill level</legend>
        <div className="mt-2 grid gap-2">
          {discoverySkills.map((skill) => (
            <label className="flex min-h-11 items-center gap-3" key={skill}>
              <input
                checked={filters.skills.includes(skill)}
                className="h-5 w-5"
                type="checkbox"
                onChange={() =>
                  onChange({
                    ...filters,
                    skills: toggleValue(filters.skills, skill),
                  })
                }
              />
              {skill}
            </label>
          ))}
        </div>
      </fieldset>
    </aside>
  );
}
