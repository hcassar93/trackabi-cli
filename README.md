# Trackabi CLI

A command-line interface for the [Trackabi API](https://api.trackabi.com/docs), built with Node.js and TypeScript.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- 🔐 API key authentication with Bearer tokens
- 👥 Multi-profile support (store separate Trackabi accounts/workspaces)
- 📋 Built-in commands for core resources:
  - Company profile
  - Members
  - Clients
  - Projects
  - Project tasks
  - Time entries
- 🎨 Table output by default, JSON output with `--json`

## Prerequisites

- Node.js >= 18
- A Trackabi account with API access enabled

## Setup Guide (API Key)

### 1. Enable API access in Trackabi

In Trackabi, ensure the user/role has API access enabled.

### 2. Generate an API key

1. Open your Trackabi account.
2. Go to **Personal settings**.
3. Create a new API key.
4. (Optional) set expiration and allowed IP restrictions.
5. Copy the key and store it securely.

> Trackabi shows API keys only once at creation time.

### 3. Install the CLI

#### Option A: Install from source

```bash
git clone https://github.com/hcassar93/trackabi-cli.git
cd trackabi-cli
npm install
npm run build
npm link
```

#### Option B: Run locally without global install

```bash
npm install
npm run dev -- --help
```

### 4. Configure credentials

```bash
trackabi-cli setup
```

You will be prompted for:

- **Profile name** (default: `default`)
- **Trackabi API key**
- **API base URL** (default: `https://api.trackabi.com`)

### 5. Verify setup

```bash
trackabi-cli company
```

If the key is valid, this returns your company profile.

## Quick Start

```bash
# configure credentials
trackabi-cli setup

# show current config (API key is masked)
trackabi-cli config

# list projects
trackabi-cli projects

# list members as JSON
trackabi-cli members --json

# list tasks for project 42
trackabi-cli project-tasks 42

# list time entries with pagination
trackabi-cli time-entries --page 1 --page-size 20
```

## Usage

### Authentication & Profiles

```bash
trackabi-cli setup [-p <profile>]
trackabi-cli config [-p <profile>] [--json]
trackabi-cli profiles --list
trackabi-cli profiles --switch
trackabi-cli profiles --delete <profile>
```

### Data commands

```bash
trackabi-cli company [--json]
trackabi-cli members [--page <n>] [--page-size <n>] [--reverse] [--json]
trackabi-cli clients [--page <n>] [--page-size <n>] [--reverse] [--json]
trackabi-cli projects [--page <n>] [--page-size <n>] [--reverse] [--json]
trackabi-cli project-tasks <project-id> [--json]
trackabi-cli time-entries [--page <n>] [--page-size <n>] [--reverse] [--json]
```

Use `-p, --profile <name>` with most commands to override the active profile.

## Configuration

Config is stored locally via the `conf` package:

- macOS: `~/Library/Preferences/trackabi-cli-nodejs/config.json`
- Linux: `~/.config/trackabi-cli-nodejs/config.json`
- Windows: `%APPDATA%/trackabi-cli-nodejs/config.json`

Saved values:

- active profile name
- per-profile API base URL
- per-profile API key

## Troubleshooting

### `Trackabi API 401` / `Trackabi API 403`

- Check API key validity.
- Confirm API access is enabled in Trackabi role settings.
- Re-run `trackabi-cli setup` to update the profile.

### `Profile "<name>" not found`

Create it first:

```bash
trackabi-cli setup -p <name>
```

### Connection errors

- Verify base URL (default: `https://api.trackabi.com`)
- Check firewall/IP allowlist rules if your key uses IP restrictions

## Development

```bash
npm install
npm run build
npm run dev -- --help
```

## API Reference

- Trackabi API docs: https://api.trackabi.com/docs
- Source OpenAPI spec: https://trackabi.com/dest/swagger.json

## License

MIT
