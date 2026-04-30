"use client";

import { useState } from "react";
import BackButton from "@/components/ui/BackButton";
import emailjs from "@emailjs/browser";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_7cukpbl",
        "template_b5f31i6",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        "FxFG8AC5XFKtaWRLb",
      )
      .then(() => {
        alert("Message sent successfully 🚀");

        setForm({
          name: "",
          email: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error(error);
        alert("Something went wrong ❌");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="p-10 max-w-xl mx-auto space-y-8">
      {/* 🔙 BACK BUTTON */}
      <BackButton />

      {/* HEADING */}
      <div>
        <h1 className="text-3xl font-bold">Contact Me</h1>
        <p className="text-neutral-500 mt-2">
          Have questions? I'd love to hear from you.
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-black"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-black"
          required
        />

        <textarea
          placeholder="Your Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full border px-4 py-2 rounded-xl h-32 outline-none focus:ring-2 focus:ring-black"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white px-6 py-3 rounded-xl w-full hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {/* EXTRA */}
      <p className="text-sm text-neutral-500 text-center">
        Or email me directly at:{" "}
        <a
          href="mailto:bravo.bunny.official@gmail.com?subject=Contact from Website"
          className="underline hover:text-black dark:hover:text-white"
        >
          bravo.bunny.official@gmail.com
        </a>
      </p>
    </div>
  );
}
