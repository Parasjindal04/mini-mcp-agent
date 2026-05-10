import { spawn } from "child_process";
import readline from "readline";

const server = spawn("node", ["server.js"]);

server.stdout.on("data", (data) => {
  console.log("\nSERVER RESPONSE:");
  console.log(data.toString());
});

function send(tool, args = []) {
  const msg = JSON.stringify({ tool, args });
  server.stdin.write(msg + "\n");
}

/*
  SIMPLE "AGENT BRAIN"
  (this is NOT AI yet, just logic)
*/
function handleInput(text) {
  const t = text.toLowerCase();

  // SAVE NOTE
  if (t.startsWith("save note")) {
    const parts = text.split(" ");
    const title = parts[2];
    const content = parts.slice(3).join(" ");

    send("saveNote", [title, content]);
    return;
  }

  // READ NOTE
  if (t.startsWith("read note")) {
    const title = text.split(" ")[2];
    send("readNote", [title]);
    return;
  }

  // LIST NOTES
  if (t === "list notes") {
    send("listNotes");
    return;
  }

  console.log("Unknown command");
}

// CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("AI Agent Started");
console.log("Commands:");
console.log("- save note <title> <content>");
console.log("- read note <title>");
console.log("- list notes");

rl.on("line", handleInput);