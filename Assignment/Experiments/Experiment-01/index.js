const EventEmitter = require("events");

// Part 1: Custom EventEmitter
const emitter = new EventEmitter();

emitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

emitter.on("exit", () => {
  console.log("Exit event triggered.");
});

emitter.emit("greet", "Pragya");
emitter.emit("exit");

// Part 2: DOM-like event handling using Node.js events
const button = new EventEmitter();

button.on("click", () => {
  console.log("Button clicked (simulated in Node.js).");
});

button.on("mouseover", () => {
  console.log("Mouse over (simulated in Node.js).");
});

button.emit("click");
button.emit("mouseover");

// Part 3: Event loop visualization
console.log("1. Synchronous code");

setTimeout(() => {
  console.log("4. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("5. setImmediate callback (usually after poll phase)");
});

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

Promise.resolve().then(() => {
  console.log("3. Promise callback");
});

console.log("Synchronous code ends");
