// Facts about Owen used across the site. Change them here, once.
export const site = {
  name: "Owen Donckers",
  title: "Owen Donckers: agents for the busywork, software you enjoy",
  description:
    "I build agentic automation and software that's a joy to use, so people spend less time at screens and more time with each other.",
  github: "https://github.com/odonckers",
  // The resumes repo publishes compiled PDFs; point this at the built file once it is live.
  resume: "https://github.com/odonckers/resumes",
};

/** Prefix an internal path with the deploy base, so links work under /portfolio/ or at "/". */
export function url(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
