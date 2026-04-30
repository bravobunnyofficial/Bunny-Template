export default function PrivacyPage() {
  return (
    <div className="p-10 max-w-3xl mx-auto space-y-6 text-neutral-700">
      <h1 className="text-3xl font-semibold text-black">Privacy Policy</h1>

      <p>
        At Bunny Templates, we respect your privacy and are committed to
        protecting your personal information.
      </p>

      <div>
        <h2 className="text-xl font-medium text-black">
          Information We Collect
        </h2>
        <p>
          We may collect basic details such as your name, email address, and
          purchase history when you use our services.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">How We Use Your Data</h2>
        <p>
          Your information is used to process orders, provide access to
          purchased products, and improve user experience.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">Payment Security</h2>
        <p>
          All payments are securely processed via Razorpay. We do not store your
          card or payment details.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">Data Sharing</h2>
        <p>
          We do not sell, trade, or share your personal information with third
          parties.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">Contact Us</h2>
        <p>
          If you have any questions:{" "}
          <a
            href="mailto:bravo.bunny.official@gmail.com"
            className="text-blue-500 underline"
          >
            bravo.bunny.official@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
