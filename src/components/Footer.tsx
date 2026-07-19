import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-clay-light bg-parchment/80 mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-bengali text-ink/80 text-sm">
              আঙন — বাংলার অস্পৃশ্য সাংস্কৃতিক ঐতিহ্যের এক ব্যক্তিগত সংরক্ষণাগার
            </p>
            <p className="text-xs text-clay-dark mt-1 font-mono">
              A personal archive of Bengal&apos;s intangible cultural heritage
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm text-clay-dark">
            <Link href="/about" className="hover:text-ink transition-colors font-bengali">
              আমাদের সম্পর্কে
            </Link>
            <span className="text-clay-light">|</span>
            <span className="font-mono text-xs">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
