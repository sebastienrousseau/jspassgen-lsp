<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Changelog

All notable changes to this project are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions
advance in `0.0.1` steps in lockstep with the jspassgen suite.

## [0.0.28] - 2026-12-31

### Added

- `--help` and `--version` (`-h`, `-V`): the program prints the answer
  and ends with status 0. Before, it ignored them and waited for an editor.
  Other arguments are still ignored.
- A manual page, `man jspassgen-lsp`, which npm installs with the package.
  A test compares its options with `--help`, and its version with
  `package.json`; `make man` installs the package into an empty folder
  and fails if the page is missing or has a formatting warning.

### Changed

- fast-check moves to 5.0.1 (development tool).

### Security

- The minimatch override floor rises to 11.0.31, which fixes
  GHSA-p9q2-3w37-w9wr, GHSA-49wm-jrhm-7jr8, GHSA-2mvf-44v5-7m6v,
  GHSA-69rp-mmxg-f33g and GHSA-x3pc-7mcg-p4r2 in the development tools.

## [0.0.27] - 2026-12-13

### Changed

- Requires `@sebastienrousseau/jspassgen` 0.0.26, pinned exactly.

### Fixed

- Align `README.md` ecosystem publication claims and `@sebastienrousseau/jspassgen` dependency documentation with live npm registry state, and advance package metadata (`package.json`, `CITATION.cff`, `SECURITY.md`, and `SUPPORT.md`) to `0.0.27`.

## [0.0.26] - 2026-12-10

### Added

- The README's Security section links the project's [OpenSSF Best
  Practices entry](https://www.bestpractices.dev/projects/17852), which
  reached the passing level on 2026-12-09.

### Changed

- Dependabot waits 7 days after a release before it proposes an update
  (`cooldown` `default-days: 7` on every ecosystem in
  `.github/dependabot.yml`), the minimum release age applied to every
  dependency. Security updates are not delayed.
- The package version is 0.0.26, in lockstep with the jspassgen suite,
  and the README demo is re-rendered for it. `SECURITY.md` and
  `SUPPORT.md` name it as the supported release, with 0.0.25
  superseded, and the README's suite paragraph names 0.0.26.
- The development toolchain in `mise.toml` is pinned to Node.js 24.23.0
  instead of "24". Its bundled npm 11.21.3 honours `min-release-age`,
  the 7-day age gate on installs; "24" resolved locally to Node.js
  24.14.0, whose npm 11.9.0 ignores it. CI still tests Node.js 22
  and 24.
- The README demo and logo are served from cloudcdn.pro instead of
  raw.githubusercontent.com, because every image of the project is
  served from cloudcdn.pro: the demo from
  `https://cloudcdn.pro/jspassgen-lsp/v1/images/demo-0.0.26.gif` and the
  logo from `https://cloudcdn.pro/jspassgen/v1/logos/jspassgen.svg`.
  The demo's file name carries the version it was published at, because
  cloudcdn.pro caches images for a year as immutable and a published
  file never changes; `scripts/readme-check.sh` requires that form.
  `.github/demo.gif` stays the source `make demo` renders, and the
  release model in `DEVELOPMENT.md` adds the step that publishes each
  new render under a new name.

### Security

- The release workflow's check job no longer uses the npm cache: its
  `actions/setup-node` step sets `package-manager-cache: false`, as the
  publish job already did, so a tag-triggered release cannot restore an
  npm cache another run wrote. zizmor 1.33.1 reported it as
  `cache-poisoning` (high); it now reports no findings.

## [0.0.25] - 2026-12-08

### Fixed

- The release notes' checksums list `SHA256SUMS` itself, so every
  asset attached to a release has its SHA-256 in the notes. The 0.0.23
  and 0.0.24 notes omitted it; the 0.0.24 notes were corrected.

### Changed

- Requires `@sebastienrousseau/jspassgen` 0.0.25, pinned exactly, the
  suite's fourth lockstep release. The server does not call it yet.
- The package version is 0.0.25. `SECURITY.md` and `SUPPORT.md` name
  it as the supported release, with 0.0.24 superseded, and the
  README's suite paragraph names 0.0.25.
- vscode-languageserver moves from 11.0.0 to 11.0.2. Development
  tools: eslint 10.15.0 to 10.16.0, fast-check 4.10.2 to 4.11.0,
  globals 17.14.0 to 17.15.0 and eslint-plugin-sonarjs 4.2.2 to 4.2.3.
  The sonarjs update brings in one new development package, aria-query
  5.3.2, approved by the maintainer and recorded in
  `docs/DEPENDENCIES.md`. prettier stays at 3.10.1 until 3.10.2 clears
  the 7-day npm cooldown.
- Workflow actions, still pinned to commit SHAs: actions/setup-node
  7.1.0 to 7.2.0, github/codeql-action 4.39.3 to 4.39.5 and
  ossf/scorecard-action 2.5.0 to 2.6.0.

### Security

- An npm override moves cross-spawn, reached at run time through
  jspassgen's clipboard support (clipboardy, execa), from 7.0.6 to
  7.1.2, past GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh and
  GHSA-w3gc-668g-rf8f. The glob and minimatch override floors rise to
  14.0.6 and 11.0.10, matching jspassgen.
- The minimatch override floor of 11.0.10 moves the development
  package from 11.0.9 past GHSA-3924-r96c-gp9w (affected 11.0.6 to
  11.0.9), so no affected version can resolve.

## [0.0.24] - 2026-11-21

### Added

- Releases carry their SLSA build provenance. The release workflow
  attests every release file with `actions/attest-build-provenance`,
  signed through Sigstore and stored as a GitHub attestation, and
  attaches the bundle, listed in the release checksums, as
  `jspassgen-lsp-<version>.intoto.jsonl`. Check a download with
  `gh attestation verify <file> --repo sebastienrousseau/jspassgen-lsp`.
  This answers the OpenSSF Scorecard Signed-Releases check.

### Changed

- Requires `@sebastienrousseau/jspassgen` 0.0.24, pinned exactly, the
  suite's third lockstep release.

## [0.0.23] - 2026-11-20

In lockstep with the jspassgen suite's 0.0.23. The server's behaviour
is unchanged: it still completes the LSP handshake only.

### Added

- Property-based tests with fast-check 4.10.2 (pinned exactly, as in
  jspassgen and the CLI), in `test/server.property.test.js`. They drive
  the server's handlers in process with generated JSON-RPC traffic cut
  into arbitrary chunks: any `initialize` gets one answer with its id
  and the server info, a synthetic secret in the params never appears
  in what the server writes, an unknown method is refused with
  MethodNotFound without ending the session, and an `initialize` result
  cannot be mutated into the next. OpenSSF Scorecard's Fuzzing check
  detects the fast-check import.
- `.github/CODEOWNERS`, naming the maintainer as the owner of every
  file.

### Changed

- `SECURITY.md` and `SUPPORT.md` name 0.0.23 as the supported release.
- The README demo is re-rendered for the new version.
- The run-time dependency `@sebastienrousseau/jspassgen` moves to
  0.0.23, still pinned exactly. The server does not call it yet.

## [0.0.22] - 2026-11-18

The first release, in lockstep with the jspassgen suite.

### Added

- A stdio language server (`bin/jspassgen-lsp.js`, on
  `vscode-languageserver`) that completes the LSP handshake: it answers
  `initialize` with its name and version, `shutdown` with `null`, and
  exits on `exit` (status 0 after `shutdown`, 1 without it). It
  advertises no capabilities yet; the weak-secret diagnostics and the
  replace-with-generated code action are not built.
- `@sebastienrousseau/jspassgen` 0.0.22 as a run-time dependency, pinned
  exactly. The server does not call it yet.
- Tests that spawn the server and exchange the handshake over JSON-RPC,
  at 100% coverage; `examples/handshake.js` and the README demo rendered
  from it.
- The repository standard: `make check`, ESLint with the complexity
  ceilings, Prettier, CI, CodeQL, the DCO check, docs lint (markdownlint,
  codespell, REUSE, links), OpenSSF Scorecard and Dependabot, with every
  action pinned to a commit SHA.
