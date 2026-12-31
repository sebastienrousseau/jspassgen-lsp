// SPDX-License-Identifier: Apache-2.0 OR MIT

/**
 * The options that end the program instead of starting the server.
 *
 * @module cli
 */

import { readFileSync } from "node:fs";

const { version } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);

const HELP = `Usage: jspassgen-lsp [options]

Language server for weak literal secrets. An editor starts it and speaks
the language server protocol to it over standard input and output.

Options:
  -V, --version  output the version number
  -h, --help     display this help
`;

const ANSWERS = new Map([
  ["-V", `${version}\n`],
  ["--version", `${version}\n`],
  ["-h", HELP],
  ["--help", HELP],
]);

/**
 * What to print for the arguments, or undefined to start the server.
 * Any other argument is left alone: the program that starts the server
 * may add its own.
 *
 * @param {string[]} args - The arguments after the program's name.
 * @returns {string | undefined}
 */
export function answerTo(args) {
  return ANSWERS.get(args.find((arg) => ANSWERS.has(arg)));
}
