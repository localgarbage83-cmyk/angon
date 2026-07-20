import Link from 'next/link';

const EXTERNAL_LINKS = {
  sylhetTrail: 'https://sylhet-trail.vercel.app',
  portfolio: 'https://my-portf-eight.vercel.app',
};

export default function AboutPage() {
  return (
    <div className="relative">
      {/* subtle heritage-motif background — low-opacity alpona-style dot lattice, fixed behind content */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, var(--tw-color-ink, #2a2420) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-gradient-to-b from-parchment via-parchment to-clay-light/30 pointer-events-none"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-10 pb-8 border-b border-clay-light">
          <h1 className="font-bengali text-3xl sm:text-4xl font-bold text-ink mb-3">
            আমাদের সম্পর্কে
          </h1>
          <p className="text-sm text-clay-dark font-mono">
            About this archive and its curator
          </p>
        </header>

        <div className="space-y-6">
          <section className="rounded-2xl border border-clay-light/60 bg-white/50 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8">
            <h2 className="font-bengali text-2xl font-bold text-ink mb-4">
              আঙন কী?
            </h2>
            <div className="font-bengali text-ink/80 leading-relaxed-bengali space-y-4">
              <p>
                আঙন একটি ব্যক্তিগত সংরক্ষণাগার — বাংলার অস্পৃশ্য সাংস্কৃতিক ঐতিহ্যের একটা ডিজিটাল জার্নাল।
                এখানে আমি আমার ভ্রমণের অভিজ্ঞতা, ঐতিহ্যবাহী রান্নার রেসিপি, লোকসঙ্গীত শিক্ষার উপকরণ,
                এবং বাউল ও লোকশিল্পীদের জীবনী ও গানের লিরিক্স সংরক্ষণ করি।
              </p>
              <p className="text-ink/60 text-sm">
                This is a personal archive — a digital journal of Bengal&apos;s intangible cultural heritage.
                Here I document my travel experiences, traditional recipes, folk music learning resources,
                and the biographies and lyrics of Baul and folk artists.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-clay-light/60 bg-white/50 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8">
            <h2 className="font-bengali text-2xl font-bold text-ink mb-4">
              কার আঙন?
            </h2>
            <div className="font-bengali text-ink/80 leading-relaxed-bengali space-y-4">
              <p>
                আমি আহমেদ কাউসার শুভো — একজন পর্যটন পরামর্শক ও সাংস্কৃতিক ঐতিহ্যের দলিলকার।
                আমার কাজ বাংলার গ্রামীণ অঞ্চলে স্থিতিশীল পর্যটনের সম্ভাবনা অনুসন্ধান করা এবং
                স্থানীয় সম্প্রদায়ের সাথে কাজ করে সেই সম্ভাবনাগুলোকে বাস্তবে রূপ দেওয়া।
              </p>
              <p className="text-ink/60 text-sm">
                I am Ahmed Kawsar Shuvo — a tourism consultant and heritage documenter.
                My work explores the potential for sustainable tourism in rural Bengal,
                collaborating with local communities to bring those possibilities to life.
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-clay-light/60 flex flex-wrap gap-3">
              
                href={EXTERNAL_LINKS.sylhetTrail}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-ink/20 bg-white/60 backdrop-blur-sm text-ink text-sm font-mono hover:bg-ink hover:text-parchment hover:border-ink transition-colors"
              >
                সিলেট ট্রেইল দেখুন ↗
              </a>
              
                href={EXTERNAL_LINKS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-ink/20 bg-white/60 backdrop-blur-sm text-ink text-sm font-mono hover:bg-ink hover:text-parchment hover:border-ink transition-colors"
              >
                আমার পোর্টফোলিও ↗
              </a>
            </div>
          </section>

          <section className="rounded-2xl border border-clay-light/60 bg-white/50 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8">
            <h2 className="font-bengali text-2xl font-bold text-ink mb-4">
              কেন আঙন?
            </h2>
            <div className="font-bengali text-ink/80 leading-relaxed-bengali space-y-4">
              <p>
                এই সংরক্ষণাগার আমার নিজের শেখার একটা মাধ্যম। লিখতে লিখতে আমি নিজেও শিখি,
                আর হারিয়ে যেতে বসা এই ঐতিহ্যগুলোকে একটা ডিজিটাল রূপ দিয়ে ধরে রাখার চেষ্টা করি —
                যাতে আগামী প্রজন্মও এগুলোর সাথে পরিচিত হতে পারে। আমার লেখা যদি অন্য কারো কাজে লাগে,
                তাহলে সেটাই আমার সবচেয়ে বড় পুরস্কার।
              </p>
              <p className="text-ink/60 text-sm">
                This archive is a medium for my own learning. As I write, I learn — and I try to give
                a digital form to traditions that are slowly fading, so future generations can still
                encounter them. If my writing helps anyone else along the way, that is my greatest reward.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-clay-light/60 bg-white/50 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8">
            <h2 className="font-bengali text-2xl font-bold text-ink mb-4">
              যোগাযোগ
            </h2>
            <div className="font-bengali text-ink/80 leading-relaxed-bengali">
              <p>
                আপনার যদি কোনো প্রশ্ন থাকে, বা কোনো নির্দিষ্ট বিষয়ে আলোচনা করতে চান,
                দয়া করে আমার সাথে যোগাযোগ করুন। আমি সবসময় নতুন ধারণা ও সহযোগিতার জন্য উন্মুক্ত।
              </p>
              <p className="mt-4 text-sm text-clay-dark font-mono">
                If you have any questions or would like to discuss a specific topic,
                please feel free to reach out. I am always open to new ideas and collaboration.
              </p>
            </div>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-clay-light">
          <div className="flex flex-wrap gap-4">
            <Link
              href="/travel"
              className="px-4 py-2 rounded-lg bg-ink text-parchment text-sm font-bengali hover:bg-ink/90 transition-colors"
            >
              ভ্রমণ দেখুন
            </Link>
            <Link
              href="/artists"
              className="px-4 py-2 rounded-lg border border-ink text-ink text-sm font-bengali hover:bg-ink hover:text-parchment transition-colors"
            >
              শিল্পী দেখুন
            </Link>
            <Link
              href="/lessons"
              className="px-4 py-2 rounded-lg border border-ink text-ink text-sm font-bengali hover:bg-ink hover:text-parchment transition-colors"
            >
              শিক্ষা দেখুন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
