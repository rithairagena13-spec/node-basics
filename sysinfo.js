
import os from "node:os";
import process from "node:process";

const platform = os.platform();
const cpuCount = os.cpus().length;
const freeMemory = (os.freemem() / (1024 * 1024)).toFixed(2);
const homeDirectory = os.homedir();
const nodeVersion = process.version;

console.log("===== SYSTEM INFORMATION =====");
console.log(`Platform: ${platform}`);
console.log(`Number of CPUs: ${cpuCount}`);
console.log(`Free Memory: ${freeMemory} MB`);
console.log(`Home Directory: ${homeDirectory}`);
console.log(`Node Version: ${nodeVersion}`);
