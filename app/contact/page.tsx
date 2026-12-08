"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, CheckCircle2, Mail, MessageCircleHeart, Send, Sparkles } from "lucide-react";
import BackButton from "@/components/ui/BackButton";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus("idle");
    try {
      await emailjs.send("service_7cukpbl", "template_b5f31i6", { from_name: form.name, from_email: form.email, message: form.message }, "FxFG8AC5XFKtaWRLb");
      setForm({ name: "", email: "", message: "" });
      setStatus("success");
    } catch (error) {
      console.error("Message delivery failed", error);
      setStatus("error");
    } finally { setLoading(false); }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
      <BackButton />
      <div className="mt-4 grid overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_20px_60px_-38px_rgba(83,43,102,.5)] backdrop-blur lg:grid-cols-[.85fr_1.15fr]">
        <section className="relative overflow-hidden bg-neutral-900 px-6 py-10 text-white sm:px-10 sm:py-14"><div className="absolute -right-24 -top-20 h-64 w-64 rounded-full bg-rose-500/30 blur-3xl" /><div className="relative"><span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-rose-200"><Sparkles size={13} /> Let&apos;s connect</span><h1 className="mt-6 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">Have an idea?<br /><span className="text-rose-300">I&apos;d love to hear it.</span></h1><p className="mt-5 max-w-sm leading-7 text-neutral-300">Questions about a template, feedback, or a little help choosing? Send a message and I&apos;ll get back to you soon.</p><div className="mt-10 space-y-4"><a href="mailto:bravo.bunny.official@gmail.com?subject=Contact from Bunny Templates" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"><span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-300 text-neutral-900"><Mail size={19} /></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">Email directly</span><span className="block truncate text-xs text-neutral-400">bravo.bunny.official@gmail.com</span></span><ArrowUpRight size={17} className="text-neutral-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a><div className="flex items-center gap-3 px-1 text-sm text-neutral-300"><MessageCircleHeart size={18} className="text-rose-300" /> Usually responds within 1–2 business days.</div></div></div></section>

        <section className="px-6 py-10 sm:px-10 sm:py-14"><h2 className="text-2xl font-semibold tracking-tight">Send a message</h2><p className="mt-2 text-sm text-neutral-500">Tell me what you need and I&apos;ll point you in the right direction.</p><form onSubmit={handleSubmit} className="mt-8 space-y-5"><label className="block text-sm font-medium">Your name<input type="text" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="How should I call you?" className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-rose-300 focus:ring-4 focus:ring-rose-100" /></label><label className="block text-sm font-medium">Email address<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-rose-300 focus:ring-4 focus:ring-rose-100" /></label><label className="block text-sm font-medium">Your message<textarea required value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="How can I help?" className="mt-2 min-h-36 w-full resize-y rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-rose-300 focus:ring-4 focus:ring-rose-100" /></label><button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Sending message..." : <><Send size={16} /> Send message</>}</button></form>{status === "success" && <p role="status" className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700"><CheckCircle2 size={18} /> Your message is on its way. Thank you!</p>}{status === "error" && <p role="alert" className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">Message could not be sent. Please try again or email directly.</p>}<p className="mt-5 text-center text-xs text-neutral-400">By sending this form, you agree to be contacted about your message. <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link></p></section>
      </div>
    </main>
  );
}
