import Link from 'next/link';

export function PaymentSuccess() {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-bg text-2xl text-green">
        ✓
      </div>
      <h1 className="mt-6 text-2xl font-bold text-ink">Payment received</h1>
      <p className="mt-2 text-muted">
        Thank you. Your application is confirmed and a TVG specialist will contact you on
        WhatsApp shortly to begin your filing.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-md bg-accent px-6 py-3 font-medium text-white hover:bg-accent-dark"
      >
        Back to home
      </Link>
    </div>
  );
}
