# 🤖 CapiBot

CapiBot is a command-line chatbot built with **Node.js** and **MySQL**. It can chat with users, store conversation history, and remember personal preferences across sessions.

This project was built to practice backend development concepts such as database integration, asynchronous programming, modular architecture, and CLI application development.

---

## ✨ Features

- 💬 Interactive CLI chatbot
- 📚 Stores chat history in MySQL
- 🧠 Persistent memory system
- 📝 View conversation history
- 🗑️ Delete conversation history
- ⌨️ Built-in commands
- ⚡ Async/Await architecture
- 🔒 Safe parameterized SQL queries

---

## 🛠️ Tech Stack

- Node.js
- JavaScript
- MySQL
- mysql2
- readline/promises

---

## 📂 Project Structure

```text
CapiBot/
│
├── index.js          # Main application
├── chatbot.js        # Chat responses
├── commands.js       # CLI commands
├── database.js       # MySQL connection
├── memory.js         # User memory system
├── package.json
└── README.md
```

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/CapiBot.git
cd CapiBot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the database

```sql
CREATE DATABASE capibot;
USE capibot;
```

Create the tables:

```sql
CREATE TABLE conversations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_message TEXT NOT NULL,
    bot_reply TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE memory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    memory_key VARCHAR(100) UNIQUE,
    memory_value TEXT
);
```

### 4. Configure your database

Edit `database.js`:

```javascript
host: "localhost",
user: "root",
password: "YOUR_PASSWORD",
database: "capibot"
```

### 5. Run the chatbot

```bash
node index.js
```

---

## 💻 Available Commands

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `/help`           | Show available commands         |
| `/history`        | View previous conversations     |
| `/delete-history` | Delete all conversation history |
| `/time`           | Display current time            |
| `/date`           | Display today's date            |
| `/clear`          | Clear the terminal              |
| `/exit`           | Exit CapiBot                    |

---

## 🧠 Memory Examples

Save information:

```text
You > My favorite language is JavaScript

Capi > Got it! I'll remember that.
```

Retrieve it later:

```text
You > What is my favorite language?

Capi > Your favorite language is JavaScript.
```

---

## 📸 Demo

```text
🤖 CapiBot Started

You > hi
Capi > Hello!

You > My favorite game is Minecraft
Capi > Got it! I'll remember that.

You > What is my favorite game?
Capi > Your favorite game is Minecraft.

You > /history

====== Chat History ======

1. You : hi
   Capi : Hello!
```

---

## 📚 What I Learned

- Node.js fundamentals
- CLI application development
- Async/Await
- MySQL CRUD operations
- Database design
- Modular project architecture
- Regular Expressions
- Error handling
- Connection pooling

---

## 🚀 Future Plans

- AI integration (Google Gemini/OpenAI)
- Streaming AI responses
- Better natural language understanding
- Plugin system
- File summarization
- Code explanation
- Publish to npm

---

## 📄 License

This project is licensed under the MIT License.
