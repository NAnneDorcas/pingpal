export interface DiscoverySport {
  sport: string;
  skillLevel: string;
}

export interface PublicContact {
  kind: "Phone" | "Instagram" | "Telegram";
  value: string;
}

export interface DiscoveryPlayer {
  user_id: string;
  display_name: string;
  primary_city: string;
  short_bio: string | null;
  updated_at: string | null;
  sports: DiscoverySport[];
  opted_in_contacts: PublicContact[];
  total_count: number;
}

export interface DiscoveryFilters {
  search: string;
  cities: string[];
  sports: string[];
  skills: string[];
}

export interface PublicPlayerProfile {
  user_id: string;
  display_name: string;
  primary_city: string;
  short_bio: string | null;
  updated_at: string | null;
  sports: DiscoverySport[];
  opted_in_contacts: PublicContact[];
}
