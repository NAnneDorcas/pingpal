import { getSupabaseClient } from "../../../lib/supabase/client";
import { caseFoldUnicode15, trimUnicodeWhiteSpace } from "../unicode/caseFold";
import type {
  DiscoveryFilters,
  DiscoveryPlayer,
  PublicPlayerProfile,
} from "../types";

const PAGE_SIZE = 20;

export function normalizeDiscoverySearch(value: string): string {
  return caseFoldUnicode15(trimUnicodeWhiteSpace(value));
}

export async function searchPublicPlayers(
  filters: DiscoveryFilters,
  offset = 0,
): Promise<{ players: DiscoveryPlayer[]; totalCount: number }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase.rpc("search_public_players", {
    p_search: normalizeDiscoverySearch(filters.search),
    p_cities: filters.cities,
    p_sports: filters.sports,
    p_skills: filters.skills,
    p_limit: PAGE_SIZE,
    p_offset: offset,
  });

  if (error) throw error;

  const rows = (data ?? []) as Array<DiscoveryPlayer>;
  return {
    players: rows,
    totalCount: rows[0]?.total_count ?? 0,
  };
}

export async function getPublicPlayerProfile(
  userId: string,
): Promise<PublicPlayerProfile | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase.rpc("get_public_player_profile", {
    p_user_id: userId,
  });

  if (error) throw error;
  if (!Array.isArray(data) || data.length === 0) return null;
  return data[0] as PublicPlayerProfile;
}
