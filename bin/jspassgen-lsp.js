#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0 OR MIT
//
// Entry point: the language server over stdio (JSON-RPC with
// Content-Length framing on stdin and stdout), unless --help or --version
// asks for an answer and nothing else.

import {
  createConnection,
  StreamMessageReader,
  StreamMessageWriter,
} from "vscode-languageserver/node";
import { answerTo } from "../src/cli.js";
import { attach } from "../src/server.js";

const answer = answerTo(process.argv.slice(2));

if (answer) {
  process.stdout.write(answer);
} else {
  attach(
    createConnection(
      new StreamMessageReader(process.stdin),
      new StreamMessageWriter(process.stdout),
    ),
  ).listen();
}
