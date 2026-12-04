const test = require("node:test");
const assert = require("node:assert/strict");
const { getMoodFromText, createChatMessage } = require("../src/companion-state");

test("detects a happy mood", () => {
  assert.equal(getMoodFromText("That is awesome, thanks!"), "happy");
});

test("detects a caring mood", () => {
  assert.equal(getMoodFromText("I had a bad day"), "caring");
});

test("defaults to neutral when no mood cue is present", () => {
  assert.equal(getMoodFromText("Can you open the notes?"), "neutral");
});

test("trims chat messages and records their role", () => {
  const message = createChatMessage("  Hello  ", "user");
  assert.equal(message.text, "Hello");
  assert.equal(message.role, "user");
  assert.ok(message.createdAt);
});

test("rejects empty chat messages", () => {
  assert.throws(() => createChatMessage("   "), /cannot be empty/);
});

test("rejects unknown message roles", () => {
  assert.throws(() => createChatMessage("Hello", "admin"), /Invalid message role/);
});