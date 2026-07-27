const { db } = require("./database");

async function saveMemory(key, value) {
  await db.query(
    `
    INSERT INTO memory(memory_key, memory_value)
    VALUES(?, ?)
    ON DUPLICATE KEY UPDATE
    memory_value = VALUES(memory_value)
    `,
    [key, value],
  );
}

async function getMemory(key) {
  const [rows] = await db.query(
    "SELECT memory_value FROM memory WHERE memory_key = ?",
    [key],
  );

  if (rows.length === 0) {
    return null;
  }

  return rows[0].memory_value;
}

module.exports = {
  saveMemory,
  getMemory,
};
