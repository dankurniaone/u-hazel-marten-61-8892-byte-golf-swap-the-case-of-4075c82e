import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = readdirSync(input)[0];
writeFileSync(output + '/' + file.slice(0, -2) + 'out', readFileSync(input + '/' + file).map(value => value ^ 32 * ((value | 32) - 97 >>> 0 < 26)));
