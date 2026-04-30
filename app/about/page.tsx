"use client";

import BackButton from "@/components/ui/BackButton";

export default function AboutPage() {
  return (
    <div className="p-10 max-w-4xl mx-auto space-y-10">
      {/* 🔙 BACK BUTTON */}
      <div className="sticky top-20 z-50 -mb-4">
  <BackButton />
</div>

      {/* HEADING */}
      <div>
        <h1 className="text-3xl font-bold mb-4">About Me</h1>
        <p className="text-neutral-600 leading-relaxed">Hi, I'm Ankush 👋</p>
      </div>

      {/* INTRO */}
      <div className="space-y-4 text-neutral-600 leading-relaxed">
        <p>
          I create high-quality digital templates that help creators,
          businesses, and freelancers save time and build better-looking
          products faster.
        </p>

        <p>
          I started this platform with a simple goal — to make premium design
          and productivity tools accessible to everyone, without the need for
          advanced skills.
        </p>

        <p>
          Whether you're building a website, managing your workflow, or growing
          on social media, my templates are designed to be easy to use, fully
          customizable, and ready to deliver results.
        </p>
      </div>

      {/* WHY CHOOSE */}
      <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Why choose my templates?</h2>

        <ul className="space-y-2 text-neutral-600">
          <li>✔ Clean & modern design</li>
          <li>✔ Easy to customize (no advanced skills needed)</li>
          <li>✔ Time-saving ready-to-use files</li>
          <li>✔ Suitable for beginners & professionals</li>
        </ul>
      </div>

      {/* WHAT I OFFER */}
      <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">What I offer</h2>

        <ul className="space-y-2 text-neutral-600">
          <li>• Website UI Kits</li>
          <li>• Social Media Templates</li>
          <li>• Notion Dashboards</li>
          <li>• Productivity Tools</li>
        </ul>
      </div>

      {/* QUOTE */}
      <div className="text-center text-neutral-500 italic">
        “I believe good design should be simple, useful, and accessible to
        everyone.”
      </div>

      {/* FOOT NOTE */}
      <div className="text-center text-sm text-neutral-500">
        Thanks for being here 🚀 <br />
        Have questions? Feel free to reach out anytime.
      </div>
    </div>
  );
}
