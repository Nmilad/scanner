const REQUIRED_KEYS = [
  "COINGECKO_API_KEY",
  "HELIUS_API_KEY",
  "BIRDEYE_API_KEY",
  "SOLSCAN_API_KEY"
];

module.exports = function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const providers = Object.fromEntries(
    REQUIRED_KEYS.map((key) => [
      key.replace("_API_KEY", "").toLowerCase(),
      { configured: Boolean(process.env[key]) }
    ])
  );

  return res.status(200).json({
    ok: true,
    service: "scaner",
    status: "bootstrap",
    providers,
    tinyfish: {
      enabled: process.env.TINYFISH_ENABLED === "true",
      configured: Boolean(process.env.TINYFISH_API_KEY)
    },
    note: "Configuration check only. This endpoint does not validate credentials or fetch market data."
  });
};
