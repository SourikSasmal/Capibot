const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "3108",
  database: "capibot",
});

async function saveConversation(userMessage, botReply) {
  await db.query(
    `
        INSERT INTO conversations
        (user_message, bot_reply)
        VALUES (?, ?)
        `,
    [userMessage, botReply],
  );
}

async function getHistory(limit = 10) {
  const [rows] = await db.query(
    `SELECT user_message, bot_reply
     FROM conversations
     ORDER BY id DESC
     LIMIT ?`,
    [limit],
  );

  return rows;
}

async function deleteHistory() {
  await db.query("DELETE FROM conversations");
}

module.exports = {
  db,
  saveConversation,
  getHistory,
  deleteHistory,
};
