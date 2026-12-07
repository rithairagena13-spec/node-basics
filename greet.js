
import { parseArgs } from "node:util";
import process from "node:process";

const { values, positionals } = parseArgs({
  options: {
    lang: {
      type: "string",
      default: "en",
    },
  },
  allowPositionals: true,
});

const name = positionals[0];
const language = values.lang;

if (!name || !["en", "rw"].includes(language)) {
  console.log("Usage: node greet.js <name> --lang=<en|rw>");
  process.exit(1);
}

if (language === "rw") {
  console.log(`Muraho ${name}!`);
} else {
  console.log(`Hello ${name}!`);
}
