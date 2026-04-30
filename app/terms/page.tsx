export default function TermsPage() {
  return (
    <div className="p-10 max-w-3xl mx-auto space-y-6 text-neutral-700">
      <h1 className="text-3xl font-semibold text-black">
        Terms & Conditions
      </h1>

      <div>
        <h2 className="text-xl font-medium text-black">Usage</h2>
        <p>
          All products available on Bunny Templates are digital and intended
          for personal use only.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">No Resale</h2>
        <p>
          You are not allowed to resell, redistribute, or share any purchased
          templates.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">Payments</h2>
        <p>
          All payments are processed securely via Razorpay. Access to products
          is granted only after successful payment.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">Refund Policy</h2>
        <p>
          Due to the nature of digital products, all sales are final and no
          refunds will be provided.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">Changes</h2>
        <p>
          We reserve the right to update or modify these terms at any time
          without prior notice.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-medium text-black">Contact</h2>
        <p>
          For any queries:{" "}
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