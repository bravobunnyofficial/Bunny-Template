import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-neutral-50">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
        
        {/* LEFT */}
        <p>
          © {new Date().getFullYear()} Bunny Templates. All rights reserved.
        </p>

        {/* RIGHT */}
        <div className="flex gap-6 hover:text-black hover:underline underline-offset-4 transition">
          <Link
            href="/privacy"
            className="hover:text-black transition"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            className="hover:text-black transition"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}