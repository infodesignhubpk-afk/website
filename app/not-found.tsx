import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// Used both on its own and inside the public layout. Keep recovery links
// available even when the image host or content database is unavailable.
export default function NotFound() {
  return (
    <section aria-labelledby="missing-page" className="grid min-h-[75svh] place-items-center bg-bg px-5 py-10 text-center text-ink">
      <div className="mx-auto w-full max-w-xl">
        <Link href="/" className="inline-block text-2xl font-bold tracking-tight">
          Design<span className="text-[#53782a]"> Hub</span>
        </Link>
        <svg aria-hidden="true" viewBox="0 0 440 198" className="mx-auto mt-3 w-full max-w-sm">
          <g fill="none" stroke="#27312b" strokeWidth="4" strokeLinecap="round">
            <path d="M104 55V10h232v45" />
            <path d="M82 10h276" />
          </g>
          <g transform="rotate(-4 220 104)">
            <rect x="50" y="42" width="346" height="136" rx="18" fill="#a2d45e" stroke="#27312b" strokeWidth="4" />
            <rect x="44" y="35" width="346" height="136" rx="18" fill="#202a26" />
            <rect x="51" y="42" width="332" height="122" rx="12" fill="none" stroke="#58635e" strokeWidth="2" />
            <g stroke="#fff" strokeWidth="17" strokeLinejoin="round" strokeLinecap="round" fill="none">
              <path d="M126 66l-37 52h58m-13-23v44M321 66l-37 52h58m-13-23v44" />
              <rect x="188" y="66" width="56" height="74" rx="26" stroke="#f5a732" />
            </g>
            <g fill="#a2d45e"><circle cx="67" cy="103" r="4"/><circle cx="367" cy="103" r="4"/></g>
          </g>
          <path d="M17 67l13 9M9 99h16m379-55 13-13m-9 37 20-5" fill="none" stroke="#f5a732" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <h1 id="missing-page" className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          <span className="sr-only">404 — </span>Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-soft">
          This link may be outdated or incomplete. Explore our signage, printing and design services, or start again from the homepage.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-full bg-[#f5a732] px-6 py-3 font-semibold text-[#202a26] hover:brightness-95">Back to home</Link>
          <Link href="/services" className="rounded-full border border-current px-6 py-3 font-semibold hover:bg-[#a2d45e]/20">Browse services</Link>
        </div>
        <nav aria-label="More Design Hub links" className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium underline underline-offset-4">
          <Link href="/products">Shop</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact us</Link>
        </nav>
      </div>
    </section>
  );
}
