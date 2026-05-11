// lib/rate-limit.ts

const RATE_LIMIT_KEY = "contact_form_submissions";
const MAX_SUBMISSIONS = 5;
const RESET_INTERVAL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface SubmissionLog {
  count: number;
  firstSubmissionAt: number;
}

export function checkRateLimit(): {
  allowed: boolean;
  remaining: number;
  resetsAt: Date | null;
} {
  if (typeof window === "undefined") {
    return { allowed: true, remaining: MAX_SUBMISSIONS, resetsAt: null };
  }

  const now = Date.now();
  const stored = localStorage.getItem(RATE_LIMIT_KEY);
  let log: SubmissionLog;

  if (stored) {
    log = JSON.parse(stored);

    // Reset if the window has passed
    if (now - log.firstSubmissionAt > RESET_INTERVAL_MS) {
      log = { count: 0, firstSubmissionAt: now };
    }
  } else {
    log = { count: 0, firstSubmissionAt: now };
  }

  const remaining = MAX_SUBMISSIONS - log.count;
  const resetsAt = new Date(log.firstSubmissionAt + RESET_INTERVAL_MS);

  return {
    allowed: remaining > 0,
    remaining: Math.max(0, remaining),
    resetsAt,
  };
}

export function recordSubmission(): void {
  if (typeof window === "undefined") return;

  const now = Date.now();
  const stored = localStorage.getItem(RATE_LIMIT_KEY);
  let log: SubmissionLog;

  if (stored) {
    log = JSON.parse(stored);
    if (now - log.firstSubmissionAt > RESET_INTERVAL_MS) {
      log = { count: 1, firstSubmissionAt: now };
    } else {
      log.count += 1;
    }
  } else {
    log = { count: 1, firstSubmissionAt: now };
  }

  localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(log));
}

export function getRemainingSubmissions(): number {
  const { remaining } = checkRateLimit();
  return remaining;
}