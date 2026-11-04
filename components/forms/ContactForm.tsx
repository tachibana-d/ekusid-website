"use client";

import { useState, useRef } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, Loader2 } from "lucide-react";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

type FormState = "idle" | "loading" | "success" | "error";

const inquiryTypes = [
  { value: "", label: "選択してください" },
  { value: "codex-consulting", label: "Codex導入・活用コンサルティング" },
  { value: "marketing-support", label: "集客・マーケティング支援" },
  { value: "other", label: "その他" },
];

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const privacyRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);
  const leadSentRef = useRef(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyRef.current?.checked) return;
    if (submittingRef.current) return;
    submittingRef.current = true;
    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json().catch(() => null);
      if (!data || data.success !== true) throw new Error("Unexpected response");
      if (!leadSentRef.current) {
        leadSentRef.current = true;
        trackEvent("generate_lead");
      }
      setState("success");
    } catch {
      setState("error");
    } finally {
      submittingRef.current = false;
    }
  };

  if (state === "success") {
    return (
      <AnimatedSection>
        <div className="bg-bg-light rounded-card p-12 text-center border border-border-base">
          <div className="w-14 h-14 rounded-full bg-emerald/10 flex items-center justify-center mx-auto mb-6">
            <div className="w-6 h-6 rounded-full bg-emerald" />
          </div>
          <h2 className="text-2xl font-bold text-navy mb-3">
            ご相談を受け付けました。
          </h2>
          <p className="text-text-gray leading-relaxed">
            内容を確認のうえ、通常2営業日以内にご返信いたします。
            <br />
            返信が届かない場合は、迷惑メールフォルダもご確認ください。
          </p>
          <p className="mt-5 text-xs leading-relaxed text-text-gray">
            お急ぎの場合は、<a href="mailto:tachibana_d@ekusid.com" className="text-navy underline hover:text-emerald transition-colors">tachibana_d@ekusid.com</a> までご連絡ください。
          </p>
        </div>
      </AnimatedSection>
    );
  }

  const inputBase =
    "w-full px-4 py-3 rounded-lg border border-border-base bg-white text-navy text-sm placeholder:text-text-gray/50 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all duration-200";

  return (
    <AnimatedSection>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-navy text-sm font-medium mb-2">
              お名前 <span className="text-emerald">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={50}
              placeholder="山田 太郎"
              className={inputBase}
            />
          </div>
          <div>
            <label className="block text-navy text-sm font-medium mb-2">
              会社名 <span className="text-emerald">*</span>
            </label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              required
              maxLength={100}
              placeholder="株式会社〇〇"
              className={inputBase}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-navy text-sm font-medium mb-2">
              メールアドレス <span className="text-emerald">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="example@company.co.jp"
              className={inputBase}
            />
          </div>
          <div>
            <label className="block text-navy text-sm font-medium mb-2">
              電話番号
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="0312345678"
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label className="block text-navy text-sm font-medium mb-2">
            お問い合わせ種別 <span className="text-emerald">*</span>
          </label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            required
            className={inputBase}
          >
            {inquiryTypes.map((t) => (
              <option key={t.value} value={t.value} disabled={t.value === ""}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-navy text-sm font-medium mb-2">
            ご相談内容 <span className="text-emerald">*</span>
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            placeholder="現状の課題やご要望をご自由にお書きください。"
            className={inputBase}
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="privacy"
            ref={privacyRef}
            defaultChecked={false}
            className="mt-1 w-4 h-4 accent-navy cursor-pointer"
          />
          <label htmlFor="privacy" className="text-text-gray text-sm leading-relaxed cursor-pointer select-none">
            <a
              href="/privacy"
              className="text-navy underline hover:text-emerald transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              プライバシーポリシー
            </a>
            に同意します
          </label>
        </div>

        {state === "error" && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-700"
          >
            送信失敗：送信できませんでした。入力内容は保持されています。時間をおいて再度お試しいただくか、
            <a href="mailto:tachibana_d@ekusid.com" className="underline">tachibana_d@ekusid.com</a>
            までご連絡ください。
          </p>
        )}

        <button
          type="submit"
          disabled={state === "loading"}
          className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-navy text-white text-sm font-medium rounded-btn hover:bg-navy-light transition-all duration-300 hover:-translate-y-0.5 hover:shadow-btn disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 group"
        >
          {state === "loading" ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              送信中...
            </>
          ) : (
            <>
              送信する
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </AnimatedSection>
  );
}
