/**
 * TinyFish integration boundary.
 *
 * ChatGPT's connected TinyFish tools are not automatically API credentials
 * or an API endpoint available to a deployed Vercel function. Do not guess
 * endpoints or authentication. Implement this adapter only after confirming
 * the official TinyFish API contract and server-side credentials.
 */
function isTinyFishEnabled() {
  return process.env.TINYFISH_ENABLED === "true" &&
    Boolean(process.env.TINYFISH_API_KEY);
}

async function collectWithTinyFish() {
  if (!isTinyFishEnabled()) {
    return {
      enabled: false,
      status: "disabled",
      reason: "TinyFish server API credentials and integration contract are not configured."
    };
  }

  return {
    enabled: true,
    status: "not_implemented",
    reason: "Implement after confirming the official TinyFish API endpoint and request schema."
  };
}

module.exports = { isTinyFishEnabled, collectWithTinyFish };
