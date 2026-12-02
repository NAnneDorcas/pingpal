import { getSupabaseClient } from "../../../lib/supabase/client";

export async function submitProfileReport(
  profileId: string,
  details: string,
) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("submit_profile_report", {
    p_subject_profile_id: profileId,
    p_details: details.trim() || null,
  });
  if (error) throw error;
  return data as string;
}

export async function submitMessageReport(
  messageId: string,
  details: string,
) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("submit_message_report", {
    p_subject_message_id: messageId,
    p_details: details.trim() || null,
  });
  if (error) throw error;
  return data as string;
}

export async function listReportCases() {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("list_report_cases");
  if (error) throw error;
  return data ?? [];
}

export async function resolveReportCase(
  caseId: string,
  resolutionNote: string,
) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { error } = await supabase.rpc("resolve_report_case", {
    p_case_id: caseId,
    p_resolution_note: resolutionNote.trim() || null,
  });
  if (error) throw error;
}
