const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");
const { askAI } = require("./ai");

const { getBotResponse } = require("./chatbot");
const { executeCommand } = require("./commands");
const { saveConversation, getHistory, deleteHistory } = require("./database");

const { saveMemory, getMemory } = require("./memory");

const rl = readline.createInterface({
  input,
  output,
});

async function main() {
  console.log("🤖 CapiBot Started");

  while (true) {
    const message = await rl.question("You > ");

    // =========================
    // Exit
    // =========================
    if (message === "/exit") {
      console.log("Capi > Goodbye!");
      break;
    }

    // =========================
    // Save Memory
    // Example:
    // My favorite language is JavaScript
    // =========================
    const saveMatch = message.match(/^my favorite (.+) is (.+)$/i);

    if (saveMatch) {
      const key = `favorite_${saveMatch[1].trim().replace(/\s+/g, "_")}`;

      const value = saveMatch[2].trim();

      await saveMemory(key, value);

      console.log("Capi > Got it! I'll remember that.");

      continue;
    }

    // =========================
    // Read Memory
    // Example:
    // What is my favorite language?
    // =========================
    const questionMatch = message.match(/^what is my favorite (.+?)(\?)?$/i);

    if (questionMatch) {
      const category = questionMatch[1].trim();

      const key = `favorite_${category
        .replace(/\?/g, "")
        .trim()
        .replace(/\s+/g, "_")
        .toLowerCase()}`;
      const value = await getMemory(key);

      if (value) {
        console.log(`Capi > Your favorite ${category} is ${value}.`);
      } else {
        console.log(`Capi > I don't know your favorite ${category} yet.`);
      }

      continue;
    }

    // =========================
    // Chat History
    // =========================
    if (message === "/history") {
      const history = await getHistory();

      console.log("\n====== Chat History ======\n");

      if (history.length === 0) {
        console.log("No conversations found.");
      } else {
        history.reverse().forEach((chat, index) => {
          console.log(`${index + 1}. You : ${chat.user_message}`);
          console.log(`   Capi: ${chat.bot_reply}\n`);
        });
      }

      continue;
    }

    // =========================
    // Delete History
    // =========================
    if (message === "/delete-history") {
      try {
        await deleteHistory();
        console.log("Capi > Chat history deleted successfully!");
      } catch (err) {
        console.log("Capi > Failed to delete history.");
        console.error(err.message);
      }

      continue;
    }

    // =========================
    // Other Commands
    // =========================
    if (message.startsWith("/")) {
      console.log("Capi >", executeCommand(message));
      continue;
    }

    // =========================
    // Normal Chat
    // =========================
    const reply = await askAI(message);

    console.log("Capi >", reply);

    try {
      await saveConversation(message, reply);
    } catch (err) {
      console.error("Failed to save conversation:", err.message);
    }
  }

  rl.close();
}

main();
