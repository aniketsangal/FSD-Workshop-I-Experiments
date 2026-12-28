# Experiment 1: Node.js Event-Driven Programming and Event Loop

## Aim
To create a custom `EventEmitter` that triggers `greet` and `exit` events, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Objectives
- Explain event-driven programming and event emitters.
- Register and invoke custom event listeners.
- Distinguish synchronous code, `process.nextTick`, timers (`setTimeout`), and immediate (`setImmediate`) callbacks.

## Files
- `event-demo.js` — Demonstrates custom events, DOM-like `click` listeners, and event loop scheduling.
- `package.json` — Node.js project manifest.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
node event-demo.js
```
Or using npm:
```bash
npm start
```

## Expected Output
```text
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
3. setTimeout callback
4. setImmediate callback
```

> **Note:** When scheduled from the main module, the relative order of `setTimeout(..., 0)` and `setImmediate()` may vary between runs.

## Result
Successfully demonstrated custom event emission with `EventEmitter`, simulated DOM-like multiple click listeners, and observed the execution order of synchronous code, `process.nextTick()`, `setTimeout()`, and `setImmediate()` in the Node.js event loop.

## Screenshot
Save the terminal output screenshot as `../output/Experiment-01.png`.
