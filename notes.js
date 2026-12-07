
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const notesPath = path.join(import.meta.dirname, "notes.json");

async function loadJSON() {
  try {
    const data = await readFile(notesPath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function saveNotes(notes) {
  await writeFile(notesPath, JSON.stringify(notes, null, 2));
}

async function addNote(text) {
  if (!text) {
    console.error('Please provide a note. Example: node notes.js add "Buy airtime"');
    process.exitCode = 1;
    return;
  }

  const notes = await loadJSON();
  notes.push(text);
  await saveNotes(notes);

  console.log("Note added successfully!");
}

async function listNotes() {
  const notes = await loadJSON();

  if (notes.length === 0) {
    console.log("No notes found.");
    return;
  }

  console.log("Your Notes:");

  notes.forEach((note, index) => {
    console.log(`${index + 1}. ${note}`);
  });
}

async function removeNote(number) {
  const index = Number(number) - 1;
  const notes = await loadJSON();

  if (!number || !Number.isInteger(index) || index < 0 || index >= notes.length) {
    console.error("Invalid note number.");
    process.exitCode = 1;
    return;
  }

  const removed = notes.splice(index, 1);
  await saveNotes(notes);

  console.log(`Removed: ${removed[0]}`);
}

async function clearNotes() {
  await saveNotes([]);
  console.log("All notes cleared!");
}

function showHelp() {
  console.log(`
Notes CLI - Available Commands:

  node notes.js add "Your note"  Add a new note
  node notes.js list             List all notes
  node notes.js remove 2         Remove note number 2
  node notes.js clear            Clear all notes
`);
}

async function main() {
  const [command, ...args] = process.argv.slice(2);

  switch (command) {
    case "add":
      await addNote(args.join(" ").trim());
      break;

    case "list":
      await listNotes();
      break;

    case "remove":
      await removeNote(args[0]);
      break;

    case "clear":
      await clearNotes();
      break;

    default:
      showHelp();
      process.exitCode = 1;
  }
}

try {
  await main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
