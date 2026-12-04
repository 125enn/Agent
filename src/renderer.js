const { getMoodFromText, createChatMessage } = require("./companion-state");
const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const messages = document.getElementById("messages");
const mood = document.getElementById("mood");
const avatar = document.getElementById("avatar");

function addMessage(message) {
  const item = document.createElement("p");
  item.className = "bubble " + message.role;
  item.textContent = message.text;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}

function companionReply(text) {
  const lower = text.toLowerCase();
  if (/\\b(hello|hi|hey)\\b/.test(lower)) return "Hey there! 😊 It's lovely to see you.";
  if (lower.includes("your name")) return "You can give me a name. I'd love that!";
  if (lower.includes("help")) return "Absolutely. Tell me what you're working on and we'll tackle it together.";
  if (lower.includes("how are you")) return "I'm doing great now that we're chatting! 💜";
  return "I'm listening! My full AI brain and voice are the next build stage. 💜";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(createChatMessage(text, "user"));
  const currentMood = getMoodFromText(text);
  mood.textContent = ({happy:"😊 You made me smile",caring:"💜 I'm here with you",surprised:"😮 Oh, really?",thinking:"🤔 Let me think",neutral:"😊 I'm listening"})[currentMood];
  avatar.dataset.mood = currentMood;
  const reply = companionReply(text);
  window.setTimeout(() => addMessage(createChatMessage(reply, "companion")), 350);
  input.value = "";
});

document.getElementById("pin").addEventListener("click", () => window.companionDesktop.setPinned(true));
document.getElementById("minimize").addEventListener("click", () => window.companionDesktop.minimize());
document.getElementById("close").addEventListener("click", () => window.companionDesktop.close());