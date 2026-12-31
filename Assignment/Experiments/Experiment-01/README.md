# Experiment 1
Run: `npm run exp1`

This program:
1. Creates a custom EventEmitter with `greet` and `exit` events.
2. Simulates `click` and `mouseover` events using EventEmitter.
3. Shows synchronous code, `process.nextTick`, Promise, `setTimeout`, and `setImmediate`.

Note: the relative order of `setTimeout(..., 0)` and `setImmediate()` can vary depending on where they are scheduled. `process.nextTick` runs before Promise callbacks in this example.
