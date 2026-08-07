# Contributing to Airplane Arcade

Airplane Arcade is a Chrome MV3 offline mini-game arcade built with plain HTML, CSS, JavaScript and Canvas.

## Local setup

```bash
# No dependencies and no build step.
```

Then open `chrome://extensions`, enable Developer mode, choose
Load unpacked, and select the repository root. There is no build step.

## Before opening a pull request

Load the extension unpacked and check that the feature you touched still
works, along with anything next to it.

## Guidelines

- Keep the change focused. One concern per pull request.
- Match the surrounding code: same naming, same file layout, same idiom.
- Do not commit `node_modules`, build output that is not already tracked, or
  anything containing a key or token.
- If you change what the extension does, update the README and the CHANGELOG in
  the same pull request.
- If you add a permission to the manifest, say in the pull request why it is
  needed. Every permission has to be justified to the Chrome Web Store, and an
  unexplained one blocks a release.

## Reporting bugs

Open an issue using the bug report template. A reproduction beats a
description: the page you were on, what you clicked, what happened, and what
you expected instead.

## Security

Please do not open a public issue for a security problem. See
[SECURITY.md](./SECURITY.md) if present, or contact the maintainer directly.
