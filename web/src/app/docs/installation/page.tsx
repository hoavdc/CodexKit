import Link from "next/link";

export default function InstallationPage() {
  return (
    <div className="max-w-4xl">
      <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        <Link href="/docs" className="hover:text-zinc-900 dark:hover:text-zinc-50">Docs</Link>
        <span>/</span>
        <span className="text-zinc-900 dark:text-zinc-50">Installation</span>
      </nav>

      <div className="mb-10 panel p-8 sm:p-10">
        <div className="eyebrow mb-5">Installation</div>
        <h1 className="section-title">Install one skill, a group or the full kit.</h1>
        <p className="mt-4 text-base leading-8 text-muted-foreground">
          CodexKit follows the official Codex Skills layout: each skill ships with <code>SKILL.md</code>, optional <code>agents/openai.yaml</code>, and standard <code>.agents/skills</code> discovery paths. The pack now covers engineering, high-reasoning work, low-reasoning office automation, department templates, and starter workspaces across project, finance, legal, operations, HR, strategy, analytics, marketing, sales, support, founder, and CX workflows.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://github.com/hoavdc/CodexKit"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-zinc-50 dark:text-zinc-900"
          >
            View on GitHub
          </a>
          <a
            href="https://github.com/hoavdc/CodexKit/releases"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
          >
            Download latest release
          </a>
        </div>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-6 text-sm text-muted-foreground">
          <span>
            Reference:{" "}
            <a
              href="https://developers.openai.com/codex/skills"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 dark:text-zinc-50 dark:decoration-zinc-700"
            >
              OpenAI Codex Skills documentation
            </a>
          </span>
          <span>Building from source requires Node <code>20.9+</code> and npm <code>10+</code></span>
        </div>
      </div>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight">Find a skill offline</h2>
        <p className="mt-4 leading-7">
          <a className="underline" href="https://github.com/hoavdc/CodexKit/releases/download/v0.12.1/codexkit-work-v0.12.1.zip">Download CodexKit Work</a>, extract it and open <code>codexkit-work/index.html</code>.
          Search in English or Vietnamese, choose a skill ZIP and extract it under <code>~/.agents/skills/</code>.
          To install a group instead, run these commands from the folder containing <code>codexkit-work</code> on a CLI with plugin support.
        </p>
        <pre className="mt-5 overflow-x-auto rounded-3xl bg-[#161617] p-5 text-sm leading-7 text-[#f8f3ea]">
          <code>{`codex plugin marketplace add ./codexkit-work
codex plugin list --marketplace codexkit-work --available --json
codex plugin add codexkit-daily-office@codexkit-work`}</code>
        </pre>
        <p className="mt-4 text-sm text-muted-foreground">Keep that folder in place. Use one installation method per skill.</p>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Clone from GitHub</h2>
        <pre className="mt-5 overflow-x-auto rounded-3xl bg-[#161617] p-5 text-sm leading-7 text-[#f8f3ea]">
          <code>{`git clone https://github.com/hoavdc/CodexKit.git
cd CodexKit`}</code>
        </pre>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Clone the repository if you plan to edit skills or build the website.
        </p>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Install all 90 skills</h2>
        <ol className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
          <li>1. Open the <a href="https://github.com/hoavdc/CodexKit/releases" target="_blank" rel="noreferrer" className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 dark:text-zinc-50 dark:decoration-zinc-700">GitHub Releases page</a> and download <code>codexkit-starter-pack-v0.12.1.zip</code>.</li>
          <li>2. Unzip the package anywhere on your machine.</li>
          <li>3. On Windows, double-click <code>START-HERE-WINDOWS.cmd</code>. On macOS or Linux, run <code>bash ./START-HERE.sh</code>.</li>
          <li>4. Restart Codex and type <code>/skills</code> to confirm all 90 skills appear.</li>
          <li>5. Open <code>skill-finder.md</code> to browse skills by situation.</li>
          <li>6. Optional: create a starter workspace with <code>CREATE-WORKSPACE-WINDOWS.cmd</code> or <code>bash ./CREATE-WORKSPACE.sh</code>.</li>
        </ol>
        <p className="mt-5 text-sm leading-7 text-muted-foreground">
          The launchers copy skills locally. Open a client with local skill support to use them. Back up customized skills before updating.
        </p>
      </section>

      <section className="mb-8 grid gap-4 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-xl font-semibold">Windows PowerShell</h2>
          <pre className="mt-4 overflow-x-auto rounded-3xl bg-[#161617] p-5 text-sm leading-7 text-[#f8f3ea]">
            <code>{`.\\scripts\\install-skills.ps1
.\\scripts\\install-skills.ps1 -Destination .\\.agents\\skills
.\\scripts\\quick-start.ps1 -List
.\\scripts\\quick-start.ps1 -Starter project-management-office -Destination .\\acme-pmo
node ./scripts/validate-pack.mjs`}</code>
          </pre>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            The default command installs into <code>$HOME/.agents/skills</code>. The second command installs repo-local skills into <code>.agents/skills</code>.
          </p>
        </div>
        <div className="panel p-6">
          <h2 className="text-xl font-semibold">macOS / Linux</h2>
          <pre className="mt-4 overflow-x-auto rounded-3xl bg-[#161617] p-5 text-sm leading-7 text-[#f8f3ea]">
            <code>{`bash ./scripts/install-skills.sh
CODEXKIT_DESTINATION=./.agents/skills bash ./scripts/install-skills.sh
bash ./scripts/quick-start.sh --list
bash ./scripts/quick-start.sh --starter finance-performance-desk --destination ./acme-finance
node ./scripts/validate-pack.mjs`}</code>
          </pre>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Use <code>--force</code> or <code>CODEXKIT_FORCE=1</code> only when you want to overwrite an existing installed skill folder.
          </p>
        </div>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">ChatGPT Work and plugin exports</h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Build portable single-skill ZIPs and curated domain plugins from the same source skill folders. These exports do not change the existing Codex install.
        </p>
        <pre className="mt-5 overflow-x-auto rounded-3xl bg-[#161617] p-5 text-sm leading-7 text-[#f8f3ea]">
          <code>{`npm run work:build
npm run work:test`}</code>
        </pre>
        <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
          <li>Use a ZIP in <code>dist/work/skill-zips/</code> when you want to upload one skill through the ChatGPT Skills interface.</li>
          <li>Use generated domain plugin folders in <code>dist/work/plugins/</code> with a supported local marketplace workflow in ChatGPT desktop Work mode or Codex.</li>
          <li>Installation options vary by plan, workspace settings, and client surface. Read <a href="https://github.com/hoavdc/CodexKit/blob/main/docs/chatgpt-work.md" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">the Work guide</a> for details and routing checks.</li>
        </ul>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Updating CodexKit</h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Use the updater for full installations only. It skips unchanged versions. Back up customizations before upgrading. For updated scripts, download and extract a fresh kit.
        </p>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-border/80 bg-[#161617] p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-[#c5b89b] mb-3">Git users</div>
            <code className="text-sm text-[#f8f3ea]">bash ./scripts/update-codexkit.sh</code>
          </div>
          <div className="rounded-3xl border border-border/80 bg-[#161617] p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-[#c5b89b] mb-3">Windows</div>
            <code className="text-sm text-[#f8f3ea]">.\scripts\update-codexkit.ps1</code>
            <div className="mt-2 text-xs text-zinc-500">Or double-click <code>UPDATE-WINDOWS.cmd</code></div>
          </div>
        </div>
        <ul className="mt-5 space-y-2 text-sm leading-7 text-muted-foreground">
          <li><strong>Git clone:</strong> Runs <code>git pull</code> + re-installs all skills with <code>--force</code>.</li>
          <li><strong>Zip download:</strong> Fetches the latest release from GitHub, syncs local skills/templates/workspaces/playbooks/automations/MCP guides, and overwrites installed skills.</li>
        </ul>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Release packaging</h2>
        <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
          <li>GitHub tags matching <code>v*</code> trigger the release workflow.</li>
          <li>Each release includes the source, starter pack, Work archive and SHA-256 checksums.</li>
          <li>The starter pack now includes skills, templates, workspaces, playbooks, automations, MCP guides, scripts, and quick-start launcher files.</li>
        </ul>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Discovery paths</h2>
        <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
          <li>Codex scans <code>.agents/skills</code> from your current working directory up to the repository root.</li>
          <li>Codex also scans <code>$HOME/.agents/skills</code> for user-wide skills that should follow you across repos.</li>
          <li>If a newly installed or updated skill does not appear, restart Codex.</li>
        </ul>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Skill structure</h2>
        <pre className="mt-5 overflow-x-auto rounded-3xl bg-[#161617] p-5 text-sm leading-7 text-[#f8f3ea]">
          <code>{`my-skill/
|-- SKILL.md
|-- agents/
|   \`-- openai.yaml
|-- references/
|-- scripts/
\`-- assets/`}</code>
        </pre>
      </section>

      <section className="mb-12 panel p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Starter workspace adoption</h2>
        <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
          <li>Choose the closest starter in <code>workspaces/</code> instead of beginning from an empty folder.</li>
          <li>Keep the structure, but rename files and sections to match the actual team cadence and terminology.</li>
          <li>Pair the workspace with one high-reasoning skill and one routine automation skill before adding more assets.</li>
        </ul>
      </section>

      <section className="mb-12 grid gap-4 sm:grid-cols-2">
        <div className="panel p-6">
          <h3 className="text-lg font-semibold">For Codex users</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Use <code>$HOME/.agents/skills</code> for personal defaults and <code>.agents/skills</code> when a team wants repository-scoped skill discovery that travels with the codebase.
          </p>
        </div>
        <div className="panel p-6">
          <h3 className="text-lg font-semibold">For ChatGPT users</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Use playbooks, automations, templates, and starter workspaces as copy-ready assets. The project still adds value even when local skill installation is unavailable.
          </p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link href="/docs/workspaces" className="panel p-6 transition-transform hover:-translate-y-0.5">
          <h3 className="text-lg font-semibold">Workspaces</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">Choose the starter kit that matches your department.</p>
        </Link>
        <Link href="/docs/modes" className="panel p-6 transition-transform hover:-translate-y-0.5">
          <h3 className="text-lg font-semibold">Modes</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">Choose the right operating surface before adding more process.</p>
        </Link>
        <Link href="/docs/skills" className="panel p-6 transition-transform hover:-translate-y-0.5">
          <h3 className="text-lg font-semibold">Skills</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">Inspect the skill pack you just installed.</p>
        </Link>
      </section>
    </div>
  );
}
