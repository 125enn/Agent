(function (root) {
  function getMoodFromText(text = "") {
    const value = String(text).toLowerCase();
    if (/\\b(haha|lol|funny|great|awesome|happy|thanks)\\b/.test(value)) return "happy";
    if (/\\b(sad|sorry|upset|tired|bad day)\\b/.test(value)) return "caring";
    if (/\\b(wow|surprise|amazing|really)\\b/.test(value)) return "surprised";
    if (/\\b(think|why|how|explain|what)\\b/.test(value)) return "thinking";
    return "neutral";
  }
  function createChatMessage(text, role = "user") {
    const content = String(text ?? "").trim();
    if (!content) throw new Error("Message cannot be empty");
    if (!["user", "companion"].includes(role)) throw new Error("Invalid message role");
    return { role, text: content, createdAt: new Date().toISOString() };
  }
  const api = { getMoodFromText, createChatMessage };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CompanionState = api;
})(typeof globalThis !== "undefined" ? globalThis : window);