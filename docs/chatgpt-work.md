# CodexKit for ChatGPT and Codex

## Choose the smallest useful install

Download [the Work archive](https://github.com/hoavdc/CodexKit/releases/download/v0.12.0/codexkit-work-v0.12.0.zip), extract it completely and open `codexkit-work/index.html` in a browser. Search by task in English or Vietnamese. The page works offline. Every card links to a skill and its larger plugin group.

**One skill.** Extract a ZIP from `skill-zips/` into `~/.agents/skills/` for personal use or `.agents/skills/` in your project for a shared workflow. Confirm the path ends in `codexkit-…/SKILL.md`, with only one skill folder. Alternatively upload the single-skill ZIP through ChatGPT Skills where available.

**A group.** Keep the extracted folder including its hidden `.agents` directory. From its parent folder use a current Codex CLI.

```bash
codex plugin marketplace add ./codexkit-work
codex plugin list --marketplace codexkit-work --available --json
codex plugin add codexkit-daily-office@codexkit-work
```

Change the last command to select another group, for example `codexkit-engineering-code@codexkit-work`. If your client lacks `plugin add`, open the desktop Plugins directory after registering the marketplace and look for **CodexKit Work**. Restart the client if necessary. Access varies with the client and workspace policy.

**Full kit.** Use the starter pack launchers only if you want every skill. Use one installation method per skill to avoid duplicate entries. No connector or MCP server is configured by these plugins.

## Verify the result

Start a new chat. Select the meeting summary skill from the picker or type the following after installing Daily Office.

```text
$codexkit-meeting-summary-generator Summarize these notes. Linh will send the budget on Friday. We have no launch date. Draft only.
```

Check that Linh owns the budget task and the launch date stays open. If a client shows a different qualified name, select the entry it offers. The explicit-only badge reflects Codex metadata. Other clients may handle selection differently.

## Update or remove

- Back up customized folders before replacing a copied skill. The starter updater is for full-pack installations.
- For a local marketplace, remove installed groups before moving the directory. Use the Plugins directory or `codex plugin remove codexkit-daily-office@codexkit-work` where supported, then `codex plugin marketplace remove codexkit-work`. Extract the new release, add the new marketplace and reinstall the groups you want.
- For a team, review the unpacked packages in `plugins/` before sharing. Keep credentials out of plugin files.

## Build from source

Run `npm run work:test` in a checkout to regenerate and test `dist/work/`. Open `dist/work/index.html` or register `codex plugin marketplace add ./dist/work`. The marketplace manifest lives at `dist/work/.agents/plugins/marketplace.json`. Existing repo-level catalogs from v0.11 development builds are no longer generated. Review any older local catalog before retiring it.

See OpenAI’s [plugin guide](https://developers.openai.com/plugins/build/plugins#build-your-own-curated-plugin-list) and [skill discovery guide](https://developers.openai.com/codex/skills).

## Keep routing predictable

A skill's frontmatter description is its trigger contract. Keep it concise and concrete: state the task it handles and the useful input or desired output. Avoid vague descriptions that overlap with many unrelated skills. The generated ZIP keeps each skill's original instructions and converts CodexKit's `version` and `category` fields into standard `metadata` entries for portable consumers.

CodexKit's source files already mark some skills as explicit-only in `agents/openai.yaml`. Preserve that choice for workflows where accidental invocation would be confusing or risky. For other skills, use descriptions that make the intended request easy to recognize.

Use two invocation patterns deliberately:

- **User-invoked:** the user asks for a named workflow or types the skill name. These skills can coordinate a multi-step flow or gather missing setup choices.
- **Model-invoked:** the assistant can select the skill when a request clearly matches its scope. These skills should be narrow, reusable procedures that work as one part of a larger task.

A user-invoked workflow can call reusable model-invoked procedures; keep the call direction one-way to avoid circular skill chains. Prefer a few focused skills that compose through clear handoffs over one skill that tries to own an entire project lifecycle.

## Evaluate routing and output

`tests/skill-routing-evals.json` is a lightweight, human-reviewed set of examples for each Work plugin group. It includes positive examples and near-miss prompts that should not route to that group. The checker verifies coverage and schema; it does not run an LLM or claim to measure model quality. When changing descriptions or group membership:

1. Update the relevant positive and negative prompts.
2. Run `npm run work:test`.
3. In the target client, manually check whether representative prompts select a useful skill and whether near-misses stay out of scope.
4. Record any observed false activations or missed activations in the PR so future edits can compare against them.

When a workflow has meaningful failure modes, add examples and verification materials to the skill itself. Keep instructions short enough to follow, and use focused reference files for longer domain material.
