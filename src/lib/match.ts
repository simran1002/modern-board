/** Normalize a skill/tag for comparison (lowercase, strip non-alphanumerics). */
function norm(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9+#.]/g, "");
}

export type MatchResult = {
  score: number; // 0–100
  matched: string[]; // job tags the user has
};

/**
 * Compute how well a job's tags match the user's skills.
 * Score = share of the job's tags the user covers (0–100).
 */
export function computeMatch(jobTags: string[], skills: string[]): MatchResult {
  if (!skills.length || !jobTags.length) return { score: 0, matched: [] };
  const skillSet = new Set(skills.map(norm));
  const matched = jobTags.filter((t) => skillSet.has(norm(t)));
  const score = Math.round((matched.length / jobTags.length) * 100);
  return { score, matched };
}

/** A short human label + tone for a match score. */
export function matchLabel(score: number): { label: string; tone: string } {
  if (score >= 75)
    return { label: "Strong match", tone: "text-emerald-600 dark:text-emerald-400" };
  if (score >= 40)
    return { label: "Good match", tone: "text-primary" };
  return { label: "Partial match", tone: "text-muted-foreground" };
}
