export const INITIAL_COURSES = [
  { id: "eng", code: "ENG 101", title: "English Composition", credits: 3, status: "passed" },
  { id: "math", code: "MATH 110", title: "College Algebra", credits: 3, status: "passed" },
  { id: "bio", code: "BIO 105", title: "Intro Biology", credits: 4, status: "in_progress" },
  { id: "hist", code: "HIST 101", title: "World History", credits: 3, status: "failed" },
];

/**
 * Compute earned, attempted, and in-progress credits from course rows.
 * Illustrative example rules:
 * - passed: counts toward earned & attempted
 * - failed: counts toward attempted only
 * - in_progress: counts toward inProgress only
 */
export function computeTranscriptTotals(courses) {
  let earned = 0;
  let attempted = 0;
  let inProgress = 0;
  for (const c of courses) {
    if (c.status === "passed") {
      earned += c.credits;
      attempted += c.credits;
    } else if (c.status === "failed") {
      attempted += c.credits;
    } else if (c.status === "in_progress") {
      inProgress += c.credits;
    }
  }
  return { earned, attempted, inProgress };
}
