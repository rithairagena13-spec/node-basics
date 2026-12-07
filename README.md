# Week 6 Day 4 — Introduction to Node.js & npm Ecosystem

## Project Overview

This project demonstrates the fundamentals of Node.js by building command-line tools using JavaScript outside the browser.

It covers Node.js core modules, ES modules, command-line arguments, file handling, asynchronous operations, and working with external APIs.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- npm
- Open-Meteo API
- Node.js built-in modules

## Project Structure

```text
week6-node-basics/
├── .gitignore
├── package.json
├── README.md
├── sysinfo.js
├── greet.js
├── wordcount.js
├── essay.txt
├── notes.js
└── kigali-weather.js
```

`notes.json` is generated automatically when notes are added and is excluded from Git because it contains user data.

## Scripts and Features

### 1. System Information — sysinfo.js

Displays:
- Operating system platform
- Number of CPUs
- Free memory in MB
- Home directory
- Node.js version

Run:

```bash
node sysinfo.js
```

### 2. Greeting CLI — greet.js

Uses Node.js `parseArgs` to process command-line arguments and supports English and Kinyarwanda greetings.

```bash
node greet.js Aline --lang=en
node greet.js Aline --lang=rw
```

### 3. Word Counter — wordcount.js

Reads a text file and displays its number of lines, words, and characters. It also handles missing files.

```bash
node wordcount.js essay.txt
```

### 4. Notes CLI — notes.js

A simple command-line notes application that stores notes in `notes.json`.

Available commands:

```bash
node notes.js add "Buy airtime"
node notes.js list
node notes.js remove 2
node notes.js clear
```

### 5. Kigali Weather — kigali-weather.js

Uses Node.js built-in `fetch` to retrieve the current temperature in Kigali from the Open-Meteo API.

```bash
node kigali-weather.js
```

Network and API errors are handled gracefully.

## Installation and Setup

1. Install Node.js (version 20.11.0 or newer).
2. Clone the repository.
3. Navigate into the project folder.
4. Run the scripts using Node.js.

No external npm packages are required.

## Key Learning Outcomes

Through this assignment, I practiced:

- Running JavaScript outside the browser.
- Working with Node.js core modules.
- Using ES modules and imports.
- Reading command-line arguments with `parseArgs`.
- Reading and writing files asynchronously.
- Building command-line applications.
- Working with JSON data.
- Using asynchronous functions and `fetch`.
- Handling errors in Node.js.
- Managing project configuration with npm.

## Author

**Ritha IRAGENA**

Week 6 — Day 4: Introduction to Node.js & the npm Ecosystem.
