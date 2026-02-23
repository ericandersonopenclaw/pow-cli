#!/usr/bin/env bun
const [a, b] = process.argv.slice(2).map(parseFloat);
console.log(Math.pow(a || 0, b || 1));
