import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, Heart, Layers3, Palette, Sparkles, Zap } from "lucide-react";
import BackButton from "@/components/ui/BackButton";

const values = [
  { icon: Palette, title: "Thoughtful design", text: "Every detail is shaped to feel beautiful, simple, and personal." },
  { icon: Clock3, title: "Made to save time", text: "Start with a strong foundation instead of a blank canvas." },
  { icon: Zap, title: "Easy to make yours", text: "Customize the message, colors, and feeling without the learning curve." },
];

const offerings = ["Personal websites and digital surprises", "Social media and celebration templates", "Creative landing pages and UI kits", "Simple productivity tools and dashboards"];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-7 sm:px-6 lg:px-8">
      <div className="mb-5"><BackButton /></div>

      <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 px-6 py-12 shadow-[0_20px_60px_-35px_rgba(83,43,102,.5)] backdrop-blur sm:px-10 md:py-16">
        <div className="absolute -right-16 top-0 h-56 w-56 rounded-full bg-violet-200/70 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-rose-200/70 blur-3xl" />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-rose-600"><Sparkles size={14} /> The person behind Bunny</span>
            <h1 className="mt-6 text-4xl font-semibold tracking-[-.055em] text-neutral-900 sm:text-5xl">Hello, I&apos;m <span className="text-rose-500">Ankush.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">I create digital templates that help people turn everyday feelings into moments worth remembering.</p>
            <p className="mt-4 max-w-xl leading-7 text-neutral-600">Bunny Templates began with a simple belief: great design should not feel complicated or out of reach. It should help you say more, create faster, and make someone smile.</p>
            <Link href="/#templates" className="mt-7 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-500">Explore the collection <ArrowRight size={16} /></Link>
          </div>
          <div className="mx-auto grid aspect-square w-full max-w-[280px] place-items-center rounded-[2rem] border border-white/80 bg-gradient-to-br from-rose-100 via-white to-violet-100 p-5 shadow-xl shadow-rose-200/30">
            <div className="grid h-40 w-40 place-items-center rounded-full border-[10px] border-white bg-neutral-900 text-center text-white shadow-lg"><div><Heart className="mx-auto mb-3 fill-rose-400 text-rose-400" size={30} /><p className="text-sm font-semibold">Designed with</p><p className="text-xl font-semibold text-rose-300">feeling</p></div></div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 py-10 md:grid-cols-3">{values.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-3xl border border-white/70 bg-white/60 p-6 shadow-[0_14px_40px_-30px_rgba(53,28,68,.5)] backdrop-blur"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-rose-100 text-rose-500"><Icon size={20} /></span><h2 className="mt-5 text-lg font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p></article>)}</section>

      <section className="grid gap-6 rounded-[2rem] border border-neutral-100 bg-neutral-900 px-6 py-10 text-white shadow-xl shadow-neutral-900/10 sm:px-10 md:grid-cols-2 md:gap-12">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-rose-300">What I create</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Templates that make the first step easier.</h2><p className="mt-4 max-w-md leading-7 text-neutral-300">Whether you are planning a surprise, launching something new, or organizing your next idea, the goal is always the same: make it feel effortless.</p></div>
        <ul className="space-y-4 self-center">{offerings.map((offering) => <li key={offering} className="flex items-start gap-3 text-sm text-neutral-200"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-rose-300" />{offering}</li>)}</ul>
      </section>

      <section className="mx-auto max-w-3xl py-14 text-center"><Layers3 size={22} className="mx-auto text-rose-400" /><blockquote className="mt-5 text-2xl font-medium leading-9 tracking-tight text-neutral-800 sm:text-3xl sm:leading-10">“I believe good design should be simple, useful, and accessible to everyone.”</blockquote><p className="mt-5 text-sm text-neutral-500">Thanks for being here. I&apos;m glad you found Bunny Templates.</p></section>
    </main>
  );
}
