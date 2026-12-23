"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Download, Check, NotebookPen } from "lucide-react";

const downloads = "https://github.com/hoavdc/CodexKit/releases/download/v0.12.1/";
const examples = [
  {
    vi: ["Tóm tắt họp", "Từ ghi chú họp đến bảng phân công", "Lan gửi báo giá trước thứ Sáu. Minh gọi khách vào thứ Hai. Chưa chốt ngày giao hàng.", "Lập bảng việc cần làm, người phụ trách và thời hạn. Tách riêng việc chưa chốt. Không tự điền thông tin còn thiếu.", "Lan · Gửi báo giá · Trước thứ Sáu\nMinh · Gọi khách · Thứ Hai\nChưa chốt · Ngày giao hàng"],
    en: ["Meeting notes", "Turn meeting notes into an action list", "Lan will send the quote before Friday. Minh will call the client on Monday. Delivery date still open.", "Make a table with tasks, owners and deadlines. List open questions separately. Leave missing details open.", "Lan · Send quote · Before Friday\nMinh · Call client · Monday\nStill open · Delivery date"],
  },
  {
    vi: ["Soạn email", "Nhắc khách xác nhận đơn hàng", "Nhờ chị Hạnh chốt số lượng trước 15 giờ thứ Năm để kịp đặt hàng. Mình tên An.", "Soạn email ngắn gọn, lịch sự, có tiêu đề và thời hạn. Chỉ viết nháp, không gửi.", "Xác nhận số lượng đặt hàng\n\nChào chị Hạnh,\nChị xác nhận giúp em số lượng trước 15 giờ thứ Năm để em kịp đặt hàng nhé.\nEm cảm ơn chị!\nAn"],
    en: ["Email", "Write a friendly reminder", "Ask Hannah to confirm quantities by 3 pm Thursday so we can place the order. My name is An.", "Draft a short, polite email with a subject and deadline. Do not send it.", "Order quantities\n\nHi Hannah,\nCould you confirm the quantities by 3 pm Thursday so we can place the order on time?\nThanks,\nAn"],
  },
  {
    vi: ["Báo cáo tuần", "Báo cáo tuần trong ba dòng", "Đã xử lý 8 trong 10 hồ sơ. Hai hồ sơ thiếu chữ ký. Tuần tới sẽ trình trưởng phòng ký.", "Viết báo cáo tuần cho quản lý, mỗi phần một dòng. Giữ nguyên số liệu và nêu kết quả, vướng mắc, bước tiếp theo.", "Kết quả · Hoàn tất 8/10 hồ sơ.\nVướng mắc · 2 hồ sơ thiếu chữ ký.\nTuần tới · Trình trưởng phòng ký."],
    en: ["Weekly report", "Write a three-line weekly update", "8 of 10 files complete. Two need signatures. Ask the department head to sign next week.", "Write three lines for my manager covering results, blockers and next steps. Preserve the figures.", "Done · 8 of 10 files complete.\nBlocked · 2 need signatures.\nNext week · Request department head approval."],
  },
];

export default function Home() {
  const [vi, setVi] = useState(true);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const lang = vi ? "vi" : "en";
  const t = (vn: string, en: string) => vi ? vn : en;
  const [, title, notes, request, result] = examples[index][lang];

  async function copy() {
    if (!field.current) return;
    try {
      await navigator.clipboard.writeText(field.current.value);
      setStatus(t("Đã chép. Dán vào ChatGPT hoặc Codex để thử.", "Copied. Paste into ChatGPT or Codex to try it."));
    } catch {
      field.current.select();
      setStatus(t("Nhấn Ctrl+C hoặc ⌘C để chép phần đã chọn.", "Press Ctrl+C or ⌘C to copy the selection."));
    }
  }

  return (
    <main lang={lang} className="mx-auto max-w-6xl px-5 pb-16 sm:px-10">
      <header className="flex items-center justify-between border-b border-border py-5">
        <span className="flex items-center gap-2 text-xl font-bold"><NotebookPen className="text-info" />CodexKit</span>
        <button className="cursor-pointer rounded-full border bg-card px-5 py-2" onClick={() => { setVi(!vi); setStatus(""); }}>{t("English", "Tiếng Việt")}</button>
      </header>
      <div className="grid items-center gap-10 py-12 lg:grid-cols-[.9fr_1.1fr] lg:py-20">
        <div>
          <p className="mb-5 font-semibold text-info">{t("Mẫu dùng ngay cho ChatGPT và Codex", "Ready-to-use templates for ChatGPT and Codex")}</p>
          <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">{t("Ghi nhanh vài dòng. Có ngay bản nháp để sửa.", "Start with rough notes. Get a draft you can use.")}</h1>
          <p className="my-6 text-lg leading-8 text-muted-foreground">{t("Chọn việc bạn cần làm, sao chép mẫu rồi dán vào ChatGPT hoặc Codex. Thử với ví dụ có sẵn hoặc thay bằng ghi chú của bạn.", "Pick a task, copy the example and paste it into ChatGPT or Codex. Try the sample as written or replace the notes with yours.")}</p>
          <a className="inline-flex items-center gap-2 rounded-full bg-teal-800 px-6 py-4 font-semibold text-white hover:bg-teal-900" href={downloads + (vi ? "CodexKit-Van-Phong.zip" : "codexkit-work-v0.12.1.zip")}><Download size={19}/>{t("Tải bộ Văn phòng miễn phí", "Download the free skill finder")}</a>
          <p className="mt-3 text-sm text-muted-foreground">{t("Mở được trên Windows và Mac. Dùng mẫu không cần cài đặt.", "Works on Windows and Mac. No installation needed to try the examples.")}</p>
        </div>
        <section className="panel min-w-0 p-5 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {examples.map((example, i) => <button key={i} aria-pressed={i === index} onClick={() => {setIndex(i); setStatus("");}} className="cursor-pointer rounded-full border px-4 py-2 text-sm font-medium aria-pressed:bg-primary aria-pressed:text-primary-foreground">{example[lang][0]}</button>)}
          </div>
          <h2 className="my-5 text-2xl font-semibold">{title}</h2>
          <label htmlFor="sample" className="text-sm font-semibold text-muted-foreground">{t("Nội dung sẽ sao chép", "What you’ll copy")}</label>
          <textarea id="sample" ref={field} className="mt-2 w-full rounded-xl border bg-card p-4 leading-6" readOnly rows={6} value={request + "\n\n" + notes} />
          <div className="my-4 rounded-xl bg-teal-700/10 p-4">
            <p className="mb-2 text-sm font-semibold text-info">{t("Kết quả minh họa", "Example result")}</p>
            <p className="whitespace-pre-line leading-7">{result}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={copy} className="flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">{status ? <Check size={16}/> : <Copy size={16}/>}{t("Sao chép mẫu", "Copy example")}</button>
            <a className="inline-flex items-center gap-2 font-medium" href="https://chatgpt.com/" target="_blank" rel="noreferrer">{t("Mở ChatGPT", "Open ChatGPT")} <ArrowRight size={16}/></a>
          </div>
          <p role="status" className="mt-3 text-sm text-info">{status}</p>
        </section>
      </div>
      <section className="border-t pt-8">
        <h2 className="text-2xl font-semibold">{t("Tải về rồi làm gì?", "After downloading")}</h2>
        <ol className="my-6 grid gap-4 md:grid-cols-3">
          {(vi ? ["Nhấp chuột phải vào tệp vừa tải và chọn Giải nén tất cả. Trên Mac, bấm đúp vào tệp.", "Mở BAT-DAU.html. Chọn một mẫu, bấm Sao chép mẫu và dán vào ChatGPT hoặc Codex.", "Đã có Codex trên Windows? Bấm đúp CAI-CHO-CODEX.cmd để thêm 10 kỹ năng. Mở cuộc trò chuyện mới để dùng."] : ["Extract the whole ZIP. On a Mac, double-click it.", "Open index.html and search for a task. Pick one skill or browse the groups.", "Use the installation guide below to add your selection to Codex."]).map((step,i)=><li className="rounded-2xl border bg-card p-5 leading-7" key={i}><span className="mb-2 block font-bold text-info">0{i+1}</span>{step}</li>)}
        </ol>
        <p className="text-sm text-muted-foreground">{t("Bỏ thông tin nhạy cảm trước khi dán. Kiểm tra lại tên, số liệu và thời hạn trước khi gửi.", "Remove sensitive details before pasting. Check names, figures and dates before sending.")}</p>
      </section>
      <footer className="mt-10 flex flex-wrap gap-6 border-t pt-6 underline underline-offset-4">
        {vi && <a href="https://github.com/hoavdc/CodexKit#muốn-nhờ-ai-cài-hộ">Nhờ AI cài hộ</a>}
        <Link href="/docs/installation">{t("Cài đặt nâng cao", "Installation guide")}</Link>
        <Link href="/docs/skills">{t("Xem 90 kỹ năng", "Browse 90 skills")}</Link>
        <Link href="/docs">{t("Tài liệu tiếng Anh", "Documentation")}</Link>
        <a href="https://github.com/hoavdc/CodexKit">GitHub</a>
      </footer>
    </main>
  );
}
