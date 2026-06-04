<a id="readme-top"></a>

<br />
<div align="center">

<h3 align="center">DrillCourt</h3>

  <p align="center">
    A dark, minimal, mobile-first pickleball drill tracking app.
    <br />
    <a href="https://github.com/IdoTanne/pickleball-drill-hub/issues/new?labels=bug&template=bug-report---.md">Report Bug</a>
    &middot;
    <a href="https://github.com/IdoTanne/pickleball-drill-hub/issues/new?labels=enhancement&template=feature-request---.md">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li>
      <a href="#ai-powered-development">AI-Powered Development</a>
      <ul>
        <li><a href="#opencode">OpenCode</a></li>
        <li><a href="#superpowers-skills">Superpowers Skills</a></li>
        <li><a href="#gitnexus-code-intelligence">GitNexus Code Intelligence</a></li>
        <li><a href="#stitch-ui-design">Stitch UI Design</a></li>
        <li><a href="#claude-code">Claude Code</a></li>
      </ul>
    </li>
    <li><a href="#design-system">Design System</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

## About The Project

DrillCourt is a precision practice tool for pickleball players. Think Strava meets Linear - a focused, distraction-free interface for tracking drills, logging sessions, and measuring improvement.

Key features:
- Drill library with structured workout plans
- Live score keeper and direction-switching timer
- Workout runner with real-time tracking
- Dark, mobile-first UI designed for courtside use

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![Next][Next.js]][Next-url]
* [![React][React.js]][React-url]
* [![TailwindCSS][TailwindCSS]][TailwindCSS-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
  ```sh
  node --version  # verify installation
  npm install npm@latest -g
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/IdoTanne/pickleball-drill-hub.git
   ```
2. Run the setup script (installs dependencies and pre-commit hook)
   ```sh
   # Linux/Mac
   bash scripts/setup.sh
   
   # Windows (PowerShell)
   .\scripts\setup.ps1
   ```
3. Configure OpenCode (for AI features)
   ```sh
   cp opencode.jsonc.example opencode.jsonc
   ```
   Edit `opencode.jsonc` and add your Google API key for Stitch. Get one at [Google AI Studio](https://aistudio.google.com/apikey).
4. Start the dev server
   ```sh
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

### Security

This project includes a pre-commit hook that scans for accidentally committed secrets (API keys, tokens, passwords). The hook runs automatically before each commit and blocks commits containing potential secrets.

**What it checks:**
- API keys (Google, AWS, generic)
- Tokens (GitHub, Bearer, JWT)
- Private keys
- Passwords and secrets

**If the hook blocks your commit:**
1. Remove the secret from your code
2. Use environment variables or `.env` files (already gitignored)
3. For false positives: `git commit --no-verify` (use with caution)

**Important:** `opencode.jsonc` is gitignored because it contains your Stitch API key. Use `opencode.jsonc.example` as a template.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

```sh
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # Run ESLint
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## AI-Powered Development

This project is built with a full AI-assisted development stack. Below is a complete guide to setting up each tool.

### OpenCode

[OpenCode](https://opencode.ai) is the primary AI coding assistant used in this project. It runs in your terminal and has full access to your codebase.

**Install:**
```sh
npm install -g opencode
```

**Configure:**

The project includes `opencode.jsonc.example` as a template. After cloning:

1. Create your local config from the template:
   ```sh
   cp opencode.jsonc.example opencode.jsonc
   ```
2. Edit `opencode.jsonc` and replace `YOUR_GOOGLE_API_KEY_HERE` with your actual key (get one from [Google AI Studio](https://aistudio.google.com/apikey)):
   ```jsonc
   "headers": {
     "X-Goog-Api-Key": "your-actual-api-key"
   }
   ```
3. Launch OpenCode in the project root:
   ```sh
   opencode
   ```

**Note:** `opencode.jsonc` is gitignored to prevent accidentally committing your API key. Never commit this file.

OpenCode reads `AGENTS.md` for project-specific instructions and `DESIGN.md` for the design system.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Superpowers Skills

[Superpowers](https://github.com/obra/superpowers) is an OpenCode plugin that adds specialized AI skills for common development workflows.

**Install:** Already configured in `opencode.jsonc` as a plugin. It installs automatically when OpenCode starts.

**What it provides:**

| Skill | When it activates |
|-------|-------------------|
| `brainstorming` | Before any creative work - creating features, building components |
| `design-taste-frontend` | Landing pages, portfolios, UI redesigns (anti-slop rules) |
| `test-driven-development` | Before writing implementation code |
| `systematic-debugging` | When encountering bugs or test failures |
| `writing-plans` | Multi-step task planning before touching code |
| `executing-plans` | Running implementation plans with review checkpoints |
| `dispatching-parallel-agents` | 2+ independent tasks that can run concurrently |
| `verification-before-completion` | Before claiming work is done - runs checks first |
| `requesting-code-review` | Before merging to verify work meets requirements |
| `receiving-code-review` | When processing review feedback |
| `finishing-a-development-branch` | Deciding how to integrate completed work |
| `using-git-worktrees` | Isolating feature work from main workspace |

These skills activate automatically based on your task. No manual invocation needed.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### GitNexus Code Intelligence

[GitNexus](https://github.com/nicholasgriffintn/gitnexus) builds a knowledge graph of your codebase, enabling impact analysis, symbol search, and execution flow tracing.

**Install:**
```sh
npm install -g gitnexus
```

**Setup:**
```sh
# Index the codebase (run once, then after major changes)
npx gitnexus analyze

# Start the MCP server (handled automatically by OpenCode config)
gitnexus mcp
```

**What it provides:**

| Capability | How to use |
|------------|-----------|
| Code exploration | `gitnexus_query` - find execution flows by concept |
| Symbol context | `gitnexus_context` - callers, callees, relationships |
| Impact analysis | `gitnexus_impact` - blast radius before editing |
| Safe renames | `gitnexus_rename` - graph-aware multi-file rename |
| Change detection | `gitnexus_detect_changes` - verify before committing |
| Route mapping | `gitnexus_route_map` - API route consumers and handlers |

GitNexus is configured as an MCP server in `opencode.jsonc` and runs automatically. The index is stored in `.gitnexus/` (gitignored).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Stitch UI Design

[Stitch](https://stitch.withgoogle.com) is Google's AI-powered UI design tool, connected as an MCP server for generating and editing screens directly from OpenCode.

**Setup:**

1. Get a Google API key from [Google AI Studio](https://aistudio.google.com/apikey)
2. Create your local OpenCode config:
   ```sh
   cp opencode.jsonc.example opencode.jsonc
   ```
3. Add your API key to `opencode.jsonc` under `mcp.stitch.headers`:
   ```jsonc
   "stitch": {
     "type": "remote",
     "url": "https://stitch.googleapis.com/mcp",
     "enabled": true,
     "headers": {
       "X-Goog-Api-Key": "your-actual-api-key"
     }
   }
   ```

**Note:** `opencode.jsonc` is gitignored. Never commit your API key.

**What it provides:**

| Capability | Description |
|------------|-------------|
| Screen generation | Generate UI screens from text prompts |
| Design systems | Create and apply consistent design tokens |
| Screen editing | Modify existing screens with natural language |
| Variants | Generate design variations of existing screens |
| Design from markdown | Create design systems from DESIGN.md files |

Stitch integrates with the project's `DESIGN.md` to maintain visual consistency across generated screens.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Claude Code

This project also supports [Claude Code](https://docs.anthropic.com/en/docs/claude-code) as an alternative AI coding assistant. The `CLAUDE.md` file at the root provides Claude Code with GitNexus integration instructions.

**Install:**
```sh
npm install -g @anthropic-ai/claude-code
```

**Usage:**
```sh
claude
```

Claude Code reads `CLAUDE.md` for project-specific GitNexus workflows and skill file references under `.claude/skills/`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Design System

All UI follows the design system defined in [`DESIGN.md`](./DESIGN.md). Quick reference:

| Token | Value |
|-------|-------|
| Background | `#0A0A0A` |
| Surface | `#141414` |
| Border | `#262626` |
| Accent | `#3B82F6` (Electric Blue) |
| Font | Inter, 16px body |
| Touch targets | 44px minimum |
| Card radius | 12px |
| Button radius | 8px |

Rules: no shadows on cards, no gradients, no animations >200ms, mobile-first single column.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Roadmap

- [ ] User authentication and profile management
- [ ] Drill session history and statistics
- [ ] Custom drill creation
- [ ] Streak tracking and goal setting
- [ ] Offline support (PWA)

See the [open issues](https://github.com/IdoTanne/pickleball-drill-hub/issues) for a full list of proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Project Link: [https://github.com/IdoTanne/pickleball-drill-hub](https://github.com/IdoTanne/pickleball-drill-hub)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[TailwindCSS-url]: https://tailwindcss.com
