function executeCommand(command) {
  switch (command) {
    case "/help":
      return `
Available Commands

/help
/time
/date
/clear
/exit`;

    case "/time":
      return new Date().toLocaleTimeString();

    case "/date":
      return new Date().toLocaleDateString();
    case "/clear":
      console.clear();
      return "Screen cleared.";

    default:
      return "Unknown command.";
  }
}

module.exports = {
  executeCommand,
};
