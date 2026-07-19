import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10 pb-8 border-b border-clay-light">
        <h1 className="font-bengali text-3xl sm:text-4xl font-bold text-ink mb-3">
          আমাদের সম্পর্কে
        </h1>
        <p className="text-sm text-clay-dark font-mono">
          About this archive and its curator
        </p>
      </header>

      <div className="space-y-8">
        <section>
          <h2 className="font-bengali text-2xl font-bold text-ink mb-4">
            আঙন কী?
          </h2>
          <div className="font-bengali text-ink/80 leading-relaxed-bengali space-y-4">
            <p>
              আঙন একটি ব্যক্তিগত সংরক্ষণাগার — বাংলার অস্পৃশ্য সাংস্কৃতিক ঐতিহ্যের একটা ডিজিটাল জার্নাল।
              এখানে আমি আমার ভ্রমণের অভিজ্ঞতা, ঐতিহ্যবাহী রান্নার রেসিপি, লোকসঙ্গীত শিক্ষার উপকরণ,
              এবং বাউল ও লোকশিল্পীদের জীবনী ও গানের লিরিক্স সংরক্ষণ করি।
            </p>
            <p>
              This is a personal archive — a digital journal of Bengal&apos;s intangible cultural heritage.
              Here I document my travel experiences, traditional recipes, folk music learning resources,
              and the biographies and lyrics of Baul and folk artists.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-bengali text-2xl font-bold text-ink mb-4">
            কার আঙন?
          </h2>
          <div className="font-bengali text-ink/80 leading-relaxed-bengali space-y-4">
            <p>
              আমি আহমেদ কাউসার শুভো — একজন পর্যটন পরামর্শক ও সাংস্কৃতিক ঐতিহ্যের দলিলকার।
              আমার কাজ বাংলার গ্রামীণ অঞ্চলে স্থিতিশীল পর্যটনের সম্ভাবনা অনুসন্ধান করা এবং
              স্থানীয় সম্প্রদায়ের সাথে কাজ করে সেই সম্ভাবনাগুলোকে বাস্তবে রূপ দেওয়া।
            </p>
            <p>
              I am Ahmed Kawsar Shuvo — a tourism consultant and heritage documenter.
              My work explores the potential for sustainable tourism in rural Bengal,
              collaborating with local communities to bring those possibilities to life.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-bengali text-2xl font-bold text-ink mb-4">
            কেন আঙন?
          </h2>
          <div className="font-bengali text-ink/80 leading-relaxed-bengali space-y-4">
            <p>
              এই সংরক্ষণাগার আমার মাস্টার্স আবেদনের একটি অংশ, কিন্তু তার চেয়েও বড় কিছু —
              এটি আমার নিজের শিক্ষার একটা মাধ্যম। লিখতে লিখতে আমি নিজেও শিখি, এবং আমার লেখা
              যদি অন্য কারোরও কাজে লাগে, তাহলে সেটাই আমার সবচেয়ে বড় পুরস্কার।
            </p>
            <p>
              This archive is part of my Master&apos;s application, but it is something larger —
              it is a medium for my own learning. As I write, I learn, and if my writing helps
              anyone else, that is my greatest reward.
            </p>
          </div>
        </section>

        <section>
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
  );
}
