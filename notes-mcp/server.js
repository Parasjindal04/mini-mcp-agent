import fs from "fs";
import path from "path";


let memory = {
  unserPreferences: [],
  recentTopics: [],
};

function updateMemory(type, value) {
  if (!memory[type]) {
    memory[type] = [];
  }

  memory[type].push(value);

  return {
    success: true,
    memory,
  };
}
const notesDir = "./notes";

if (!fs.existsSync(notesDir)) {
  fs.mkdirSync(notesDir);
}

// Tool: save note
function saveNote(title, content) {
  const filePath = path.join(notesDir, `${title}.txt`);
  fs.writeFileSync(filePath, content);

  return {
    success: true,
    message: `Saved note: ${title}`,
  };
}

// Tool: read note
function readNote(title) {
  const filePath = path.join(notesDir, `${title}.txt`);

  if (!fs.existsSync(filePath)) {
    return {
      success: false,
      message: "Note not found",
    };
  }

  return {
    success: true,
    content: fs.readFileSync(filePath, "utf-8"),
  };
}

function deleteNote(title) {
  const filePath = path.join(notesDir, `${title}.txt`);

  if (!fs.existsSync(filePath)) {
    return { success: false, message: "Note not found" };
  }

  fs.unlinkSync(filePath);
  return { success: true, message: `Deleted note: ${title}` };
}

function searchNotes(keyword) {
  const files = fs.readdirSync(notesDir);

  const results = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(notesDir, file), "utf-8");

    if (content.toLowerCase().includes(keyword.toLowerCase())) {
      results.push({
        title: file.replace(".txt", ""),
        content,
      });
    }
  }

  return results;
}


// Tool: list notes
function listNotes() {
  return fs.readdirSync(notesDir);
}

// Fake MCP-style interface
const tools = {
  saveNote,
  readNote,
  listNotes,
  deleteNote,
  searchNotes,
  updateMemory,
  executePlan
};

console.log("MCP Notes Server Running");

let inputBuffer = "";

function handleInput(rawInput) {
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return;
  }

  let input;

  try {
    input = JSON.parse(trimmed);
  } catch (error) {
    console.log(JSON.stringify({
      error: "Invalid JSON input",
    }));
    return;
  }

  const { tool, args } = input;

  if (!tools[tool]) {
    console.log(JSON.stringify({
      error: "Tool not found",
    }));
    return;
  }

  const result = tools[tool](...(args || []));

  console.log(JSON.stringify(result));
}
function executePlan(steps) {
  const results = [];

  for (const step of steps) {
    const { tool, args } = step;

    if (!tools[tool]) {
      results.push({ error: `Tool not found: ${tool}` });
      continue;
    }

    const result = tools[tool](...(args || []));
    results.push({ tool, result });
  }

  return results;
}

process.stdin.setEncoding("utf8");

process.stdin.on("data", (data) => {
  inputBuffer += data;

  let newlineIndex = inputBuffer.indexOf("\n");

  while (newlineIndex !== -1) {
    const line = inputBuffer.slice(0, newlineIndex);
    inputBuffer = inputBuffer.slice(newlineIndex + 1);
    handleInput(line);
    newlineIndex = inputBuffer.indexOf("\n");
  }
});

process.stdin.on("end", () => {
  handleInput(inputBuffer);
});