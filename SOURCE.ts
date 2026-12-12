// Readable source for the golfed Tiny RLE entry in main.ts.
// The input starts with a count line; every following line is
// encoded independently by replacing each maximal run of one
// repeated character with the run length plus that character.
const fs = require("fs");

function encodeLine(line: string): string {
  return line.replace(/(.)\1*/g, (run, ch) => run.length + ch);
}

function encode(text: string): string {
  const lines = text.split("\n");
  return lines.slice(1).map(encodeLine).join("\n");
}

function main(): void {
  const input = fs.globSync("/input/*")[0];
  const output = "/output" + input.slice(6, -2) + "out";
  fs.writeFileSync(output, encode(`${fs.readFileSync(input)}`));
}

main();
