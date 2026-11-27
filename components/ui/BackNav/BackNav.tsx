import Link from "next/link";

export default function BackNav() {
  return (
    <nav className="flex items-center justify-between bg-[#f8f6f1] px-4 py-3">
      <Link
        href="/"
        className="flex items-center gap-1 font-inter text-sm text-[#2a2420]"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Home
      </Link>

      <button
        type="button"
        aria-label="More"
        className="flex size-8 items-center justify-center rounded-full border border-[#E9E3D9] bg-white text-[#2a2420]"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="currentColor"
          aria-hidden
        >
          <circle cx="5" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="19" cy="12" r="1.5" />
        </svg>
      </button>
    </nav>
  );
}
