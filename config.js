const envKeys = {
  coingecko: "COINGECKO_API_KEY",
  helius: "HELIUS_API_KEY",
  birdeye: "BIRDEYE_API_KEY",
  solscan: "SOLSCAN_API_KEY"
};

function getProviderConfig() {
  return Object.fromEntries(
    Object.entries(envKeys).map(([provider, envName]) => [
      provider,
      { configured: Boolean(process.env[envName]) }
    ])
  );
}

module.exports = { envKeys, getProviderConfig };
