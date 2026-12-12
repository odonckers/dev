// Facts about Owen used across the site. Change them here, once.
export const site = {
  name: "Owen Donckers",
  title: "Owen Donckers",
  description:
    "I build agentic automation and software that's a joy to use, so people spend less time at screens and more time with each other.",
  github: "https://github.com/odonckers",
  x: "https://x.com/thedonckerino",
  linkedin: "https://www.linkedin.com/in/owen-donckers-23b1461bb/",
};

/** Prefix an internal path with the deploy base, so links work at "/" or under a subpath. */
export function url(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
