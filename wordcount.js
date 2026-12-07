
import { readFile } from "node:fs/promises";
import process from "node:process";

const filename = process.argv[2];

if (!filename) {
  console.log("Usage: node wordcount.js <filename>");
  process.exit(1);
}

async function countWords() {
  try {
    const content = await readFile(filename, "utf8");

    const lines = content.length === 0
      ? 0
      : content.split(/\r\n|\r|\n/).length;

    const words = content.trim()
      ? content.trim().split(/\s+/).length
      : 0;

    const characters = [...content].length;

    console.log(`File: ${filename}`);
    console.log(`Lines: ${lines}`);
    console.log(`Words: ${words}`);
    console.log(`Characters: ${characters}`);
  } catch (error) {
    if (error.code === "ENOENT") {
      console.error(`Error: File "${filename}" does not exist.`);
    } else {
      console.error(`Error reading file: ${error.message}`);
    }

    process.exitCode = 1;
  }
}

await countWords();
