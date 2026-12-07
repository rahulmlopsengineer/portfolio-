import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

loadEnvConfig(process.cwd(), false);

const errors = [];
const siteUrl = process.env.SITE_URL?.trim();
const expectedHosts = new Set(["rahulaiml.in", "www.rahulaiml.in"]);

if (!siteUrl) {
  errors.push("SITE_URL is required. Set it to https://rahulaiml.in before deploying.");
} else {
  try {
    const parsed = new URL(siteUrl);
    if (parsed.protocol !== "https:") errors.push("SITE_URL must use HTTPS.");
    if (!expectedHosts.has(parsed.hostname.toLowerCase())) {
      errors.push("SITE_URL must use rahulaiml.in or www.rahulaiml.in.");
    }
    if (parsed.username || parsed.password || parsed.search || parsed.hash || parsed.pathname !== "/") {
      errors.push("SITE_URL must contain only the HTTPS origin, without credentials, path, query, or fragment.");
    }
  } catch {
    errors.push("SITE_URL must be a valid HTTPS URL.");
  }
}

const groqApiKey = process.env.GROQ_API_KEY?.trim();
if (!groqApiKey || /^(replace|your|changeme|todo)/i.test(groqApiKey)) {
  errors.push("GROQ_API_KEY must be set to a real key before deploying the chat feature.");
}
if (process.env.NEXT_PUBLIC_GROQ_API_KEY) {
  errors.push("Remove NEXT_PUBLIC_GROQ_API_KEY; provider keys must remain server-side.");
}

if (errors.length > 0) {
  console.error("Deployment checks failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("Deployment checks passed: HTTPS site URL and Groq key are configured.");
}
