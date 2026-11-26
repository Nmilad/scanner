module.exports = function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  return res.status(501).json({
    ok: false,
    status: "not_implemented",
    message: "The scan pipeline is not implemented yet. Provider API contracts, quotas, and credentials must be verified first."
  });
};
