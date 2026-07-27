function getBotResponse(message) {
  const msg = message.toLowerCase().trim();

  if (msg === "hello" || msg === "hi") {
    return "Hello!";
  }

  if (msg === "how are you") {
    return "I'm doing great!";
  }

  if (msg === "bye") {
    return "See you later!";
  }

  return "I don't understand that yet.";
}

module.exports = {
  getBotResponse,
};
