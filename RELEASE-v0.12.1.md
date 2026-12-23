# CodexKit v0.12.1

**[Tải bộ Văn phòng](https://github.com/hoavdc/CodexKit/releases/download/v0.12.1/CodexKit-Van-Phong.zip)** · Giải nén, mở **BAT-DAU.html** và chọn **Sao chép mẫu**. Dán vào ChatGPT, Claude hoặc Codex để thử. Trên Windows đã có Codex, bấm đúp **CAI-CHO-CODEX.cmd** để cài 10 kỹ năng. [Nhờ AI cài giúp](https://github.com/hoavdc/CodexKit/blob/v0.12.1/README.md#muốn-nhờ-ai-cài-hộ).

This patch corrects the full PowerShell installer when you change folders before choosing a relative destination. The ten office skills are unchanged.

Find the right skill in English or Vietnamese and install just the part you need. This release includes the Work exports developed on main after v0.10.0.

## Choose a download

- **CodexKit-Van-Phong.zip** — Four Vietnamese examples for any chat app and a Windows installer for ten Codex skills.

- **codexkit-work-v0.12.1.zip** — Extract the entire archive and open `codexkit-work/index.html`. Search offline, copy a prompt, or choose one of 90 skill ZIPs and 14 group ZIPs. No Node.js installation is needed.
- **codexkit-starter-pack-v0.12.1.zip** — Use the Windows or Bash launcher to install all 90 skills. Includes templates, workspaces, automation recipes and the Vietnamese quick start.
- **codexkit-source-v0.12.1.zip** — Full source including the documentation site.
- **SHA256SUMS.txt** — SHA-256 digests of the four ZIP files.

## Try a plugin in Codex

From the folder containing the extracted `codexkit-work` directory, run the following with a CLI that supports these commands.

```sh
codex plugin marketplace add ./codexkit-work
codex plugin list --marketplace codexkit-work --available --json
codex plugin add codexkit-daily-office@codexkit-work
```

Open a new chat and try `$codexkit-meeting-summary-generator Summarize these notes. Linh will send the revised budget on Friday. The launch date is undecided.`

Keep the marketplace folder in place. Avoid installing the same skills twice. Client features depend on version and workspace settings. See the [installation guide](https://github.com/hoavdc/CodexKit/blob/v0.12.1/docs/chatgpt-work.md) for alternatives.

## Upgrading

Extract into a fresh folder, especially if you used an older starter pack. Back up customized skills before replacing them. The starter updater manages the full pack and can overwrite skills on an upgrade. Update local marketplace installations separately. The generated marketplace has moved into `dist/work` for source builds.

**Tiếng Việt** — Giải nén gói Work, mở `index.html`, chọn Tiếng Việt rồi thử tìm “tom tat cuoc hop”. Xem [hướng dẫn nhanh](https://github.com/hoavdc/CodexKit/blob/v0.12.1/HUONG-DAN-NHANH.md).
