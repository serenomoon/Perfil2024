const SITE_URL = "https://saulofernandez.com.ar";

export default function sitemap() {
  const routes = ["", "/about", "/jobs", "/contact"];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/jobs" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.8,
  }));
}
