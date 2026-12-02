import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Artfol x Artiss — Announcement",
  description:
    "Artfol is joining forces with Artiss. The full announcement: what's happening, why, and what comes next.",
};

// The announcement, as data. Each section renders as an editorial row: the
// heading in a narrow left column, the copy in a wide right one, with a
// hairline rule above. Paragraphs in [square brackets] are unfinished draft
// notes and render muted so they're easy to spot while writing.
// The year-by-year strip under "When": huge year, bold title, short blurb,
// with an image placeholder on the opposite side each row. Blurbs in
// [brackets] are drafts, same convention as the sections.
// A row with an `image` fills a square frame (cropped with object-cover);
// without one it shows a 16:10 tone-block placeholder.
const years: {
  year: string;
  title: string;
  text: string;
  image?: string;
  /** Grayed footnote under the photo. */
  caption?: string;
}[] = [
  {
    year: "2020",
    title: "Artfol as an idea",
    text: "After a decade on Instagram, a passion project starts taking shape: a social platform built for artists, where challenges and discovery aren't at the mercy of an algorithm.",
    image: "/images/timeline-2020.png",
    caption: "Early prototype, taken on 8.24.2020",
  },
  {
    year: "2021",
    title: "Artfol launches",
    text: "Artfol goes live, with art challenges and chronological feeds at its heart.",
    image: "/images/timeline-2021.png",
    caption: "Screenshots taken from Artfol during 2021 launch",
  },
  {
    year: "2022",
    title: "Artfol Web",
    text: "Artfol comes to the browser, so your work is no longer confined to a phone screen.",
    image: "/images/timeline-2022.png",
    caption: "Artfol website closed beta, 20.12.2022",
  },
  {
    year: "2023",
    title: "Foley joins Artfol",
    text: "Foley arrives as Artfol's mascot — and the community grows past 500,000 registered artists, with thousands of challenges and millions of artworks shared.",
    image: "/images/timeline-2023.png",
    caption: "Foley officially joins Artfol 18.07.2023",
  },
  {
    year: "2024",
    title: "Launching a brand new app",
    text: "A rebuilt Artfol app ships, and XP-Pen joins as an advertiser.",
    image: "/images/timeline-2024.png",
    caption: "Promotional post for new app 31.08.2024",
  },
  {
    year: "2025",
    title: "Hosting the Global Comic Awards",
    text: "Artfol hosts the Global Comic Awards, celebrating comic artists from across the community.",
    image: "/images/timeline-2025.png",
    caption: "Global Comic Awards 01.09.2025",
  },
  {
    year: "2026",
    title: "More events, more features",
    text: "In 2026, Artfol was joined by many brands to host events and campaigns, such as Lollipopins, Clip Studio Paint and Vograce.",
    image: "/images/timeline-2026.png",
    caption: "Posts and events shared on @artfolapp",
  },
  {
    year: "2027",
    title: "The move to artiss.com",
    text: "The new Artiss experience launches in early January: one platform to share your work, grow an audience and earn from what you make.",
  },
];

// The FAQ under its own editorial row. An answer may end in a link; `link`
// renders after the answer text, styled like the hero's Kezui link.
const faqs: {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}[] = [
  {
    question: "When does Artiss.com launch?",
    answer:
      "Officially in early January 2027 — but the site is in early access right now, and anyone with an Artfol account can join today.",
  },
  {
    question: "Will you still be in charge of the platform?",
    answer:
      "Yes. I'll be joined by a co-founder, but I'm keeping control of the social side of the platform.",
  },
  {
    question: "Are the terms or community guidelines changing?",
    answer: "No — everything stays exactly as it is.",
  },
  {
    question: "Will my account and everything on it carry over?",
    answer:
      "Yes. Log in with your Artfol credentials and you can use Artiss exactly the way you're used to.",
  },
  {
    question: "What happens to Foley?",
    answer:
      "Foley is coming with us to Artiss! We're working on more fun ways to fit them into the platform — see if you can find them on Artiss.com.",
  },
  {
    question: "I have feedback or thoughts — where do I leave them?",
    answer: "We read every submission.",
    link: { label: "Leave them here", href: "#" },
  },
];

const sections: {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Renders a placeholder image grid after the copy. */
  imageGrid?: boolean;
  /** Renders the FAQ list after the copy. */
  faq?: boolean;
  /** Renders the year-by-year timeline strip after the copy, full width. */
  timeline?: boolean;
}[] = [
  {
    heading: "The start of Artfol",
    paragraphs: [
      "Artfol started as a passion project after I'd spent a decade on Instagram. What really pushed me to build it was art challenges. I always thought there had to be a better way to take part in them. I joined plenty myself, most notably the challenges run by Angel Ganev, who I later worked with to help set up and moderate their Discord server.",
      "Back then, you needed a special hashtag to find challenge entries on Instagram. Even that workaround has become unreliable now that Instagram has removed chronological sorting.",
      "When I started in 2020, there wasn't really a social platform built for artists. Everyone I knew wanted somewhere to go that wasn't Instagram or Twitter, a place where sharing your work, joining a challenge and being discovered weren't at the mercy of an algorithm built for something else. So I made one.",
      "Since then, we've grown into a community of over 500,000 registered users, with thousands of community challenges and millions of artworks shared. Seeing the artwork, the friendships and the little corners of the community you've built here has been one of the coolest things I've ever been able to experience.",
      "This next chapter of Artfol won't take any of that away. We will be restructuring some things, though, and I'll walk you through exactly what that means below.",
    ],
  },
  {
    heading: "What's happening",
    paragraphs: [
      "For the past few months, I've been thinking hard about what comes next for Artfol and how to make it better for artists. Today, I'm happy to say that Artfol is joining forces with Artiss.",
      "This isn't a takeover or an acquisition in the business sense. Artfol stays a social network for artists, and every feature that makes it great is staying. You'll still be able to share your art, discover new people, join challenges and meet other creatives.",
      "What changes is that we now have the team and the resources to build the things you've been asking for, including:",
    ],
    bullets: [
      "More community events and challenges",
      "A better, more active Discord",
      "Upgraded infrastructure, so the platform is faster and more reliable",
      "[Add more here, e.g. new profile features, better discovery, mobile improvements]",
    ],
  },
  {
    heading: "Our mission",
    paragraphs: [
      "We're building Artiss.com, a merger of Artiss.shop and Artfol.app. Our mission is to give artists one platform with the tools they need to build their careers: a place to share their work, grow an audience, join a community and earn from what they make.",
    ],
  },
  {
    heading: "Why Artiss",
    paragraphs: [
      "The main reason I feel Artiss is the right fit is what they've spent the last three years building: a robust merchandising pipeline. In practice, that means print on demand for artists. You'll be able to turn your artwork into real products, like [prints, stickers, apparel, etc.], without paying upfront for stock, handling shipping yourself or running your own store.",
      "For a lot of you, that's a way to earn from your art on a platform built around your work. It's something I've wanted to offer for years, and it would have taken us a long time to build from scratch. Artiss has already done the hard part, so we can bring it to Artiss.com the right way, with you in control of what you sell.",
      "Artiss also works with artists who have over 10 million followers combined. That brings a lot more eyes to the platform: more people discovering art, more visitors finding your work, and more opportunities for everyone here to be seen.",
    ],
  },
  {
    heading: "Artiss.com",
    paragraphs: [
      "As the two platforms come together, Artfol will be rebranded to Artiss and will live at artiss.com. On their side, Artiss is also moving its operations from artiss.shop to artiss.com.",
      "Artfol has been around for years, and for a lot of you it's been a familiar place to post your work. I completely understand that a new name and a new look will take some getting used to. I've had to get used to it too.",
      "[Add one line on what carries over, e.g. “Your account, artwork, followers and challenge history will all move across with you.”]",
    ],
  },
  {
    heading: "Bringing you more features",
    paragraphs: [
      "Because of Artiss' existing infrastructure, we're building out print on demand along with other ways for artists to earn from their work. It will take time to release fully, but it's something we're really excited about.",
      "We also want to bring more to everyone. I'm especially excited about the customization we've built for the new site. You'll get full profile customization, so you can rearrange, hide and organize your tabs however you like. There are also more colors and wallpapers for free users, and Prisma users will be able to upload any wallpaper they choose.",
      "This is still the early days of the new platform, and we want to build it the way you want it. The new site has a feedback form, so please use it to tell us what's working, what's broken and what you'd like to see next. Every submission gets read, and your feedback will shape what we build.",
    ],
  },
  {
    heading: "FAQ",
    faq: true,
  },
  {
    heading: "When",
    paragraphs: [
      "We're aiming to launch the new Artiss experience in early January 2027. Here's the order things will happen in:",
    ],
    bullets: [
      "Soft launch: a preview of the new site, still under the Artfol name, while the current Artfol stays up. Try it, break it and tell us what's wrong.",
      "Quality-of-life fixes and Prisma features: rolling out to everyone.",
      "Commerce features: prints, shops and the new commissions system.",
      "The move to artiss.com: early January 2027.",
    ],
    timeline: true,
  },
  {
    heading: "The new look",
    imageGrid: true,
  },
];

// Brand tones the placeholder images cycle through.
const TONES = ["bg-pink", "bg-periwinkle", "bg-cream", "bg-yellow"];

// Draft notes wrapped in [brackets] render muted and italic so they can't be
// mistaken for finished copy.
function isDraftNote(text: string) {
  return text.startsWith("[") && text.endsWith("]");
}

function Copy({ text }: { text: string }) {
  return (
    <p
      className={`text-[19px] leading-8 ${
        isDraftNote(text) ? "text-ink/35 italic" : "text-ink/80"
      }`}
    >
      {text}
    </p>
  );
}

export default function Announcement() {
  return (
    <div className="flex-1 bg-white text-ink">
      <main className="mx-auto max-w-5xl px-6 sm:px-10">
        {/* Hero — art left, announcement right, like a moving notice. */}
        <header className="flex flex-col items-center gap-10 pt-16 pb-20 sm:flex-row sm:gap-16 sm:pt-24 sm:pb-28">
          <img
            src="/images/moved.png"
            alt=""
            className="w-60 shrink-0 sm:w-80"
          />
          <div className="min-w-0 flex-1 text-center sm:text-left">
            <p className="text-sm tracking-[0.25em] text-ink/50 uppercase">
              Artfol x Artiss
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">
              We have <em>moved</em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[19px] leading-8 text-ink/70 sm:mx-0">
              Hey everyone, Stefan here, but you probably know me as Pocky or{" "}
              <a
                href="https://artiss.com/artist/kezui"
                className="font-medium text-blue-600 underline decoration-blue-600/40 underline-offset-4 hover:decoration-blue-600"
              >
                Kezui
              </a>
              . I've got some big updates about the future of Artfol. I
              know it's a lot to take in, but please read through everything.
              We have so much planned, and I hope you'll all join us for it.
            </p>
          </div>
        </header>

        {/* The letter — one editorial row per section: hairline rule, heading
            in the narrow left column, copy in the wide right one. */}
        {sections.map((section) => (
          <section
            key={section.heading}
            className="border-t border-ink/10 py-12 sm:py-16"
          >
            <div className="grid gap-6 sm:grid-cols-[1fr_2.2fr] sm:gap-12">
            <h2 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
              {section.heading}
            </h2>

            <div className="min-w-0 space-y-5">
              {section.paragraphs?.map((text) => (
                <Copy key={text} text={text} />
              ))}

              {section.bullets ? (
                <ul className="space-y-3">
                  {section.bullets.map((text) => (
                    <li
                      key={text}
                      className="relative pl-6 text-[19px] leading-8"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-[0.85em] left-0 h-px w-3.5 bg-ink/40"
                      />
                      <span
                        className={
                          isDraftNote(text)
                            ? "text-ink/35 italic"
                            : "text-ink/80"
                        }
                      >
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.faq ? (
                <dl className="space-y-8">
                  {faqs.map(({ question, answer, link }) => (
                    <div key={question}>
                      <dt className="text-[19px] leading-8 font-semibold">
                        {question}
                      </dt>
                      <dd className="mt-1 text-[19px] leading-8 text-ink/70">
                        {answer}{" "}
                        {link ? (
                          <a
                            href={link.href}
                            className="font-medium text-blue-600 underline decoration-blue-600/40 underline-offset-4 hover:decoration-blue-600"
                          >
                            {link.label}
                          </a>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {section.imageGrid ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {TONES.map((tone) => (
                    <div
                      key={tone}
                      className={`flex aspect-[4/3] items-center justify-center rounded-2xl ${tone}`}
                    >
                      <span className="text-sm tracking-wide text-ink/50 italic">
                        image
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
            </div>

            {/* The year strip — full width, outside the two-column grid.
                Rows alternate sides: even years put the copy first, odd
                years lead with the image. */}
            {section.timeline ? (
              <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-28">
                {years.map(({ year, title, text, image, caption }, i) => (
                  <div
                    key={year}
                    className="grid items-center gap-8 sm:grid-cols-2 sm:gap-16"
                  >
                    <div className={i % 2 ? "sm:order-2" : ""}>
                      <p className="font-display text-7xl leading-none tracking-tight sm:text-8xl">
                        {year}
                      </p>
                      <h3 className="mt-3 font-display text-2xl tracking-tight sm:text-3xl">
                        {title}
                      </h3>
                      <p
                        className={`mt-3 max-w-md text-[17px] leading-7 ${
                          isDraftNote(text)
                            ? "text-ink/35 italic"
                            : "text-ink/70"
                        }`}
                      >
                        {text}
                      </p>
                    </div>
                    {image ? (
                      <figure className={i % 2 ? "sm:order-1" : ""}>
                        <img
                          src={image}
                          alt={title}
                          className="aspect-square w-full rounded-4xl object-cover"
                        />
                        {caption ? (
                          <figcaption className="mt-2 text-sm text-ink/40">
                            {caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ) : (
                      <div
                        className={`flex aspect-[16/10] items-center justify-center rounded-2xl ${
                          TONES[i % TONES.length]
                        } ${i % 2 ? "sm:order-1" : ""}`}
                      >
                        <span className="text-sm tracking-wide text-ink/50 italic">
                          image
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        ))}

        <footer className="border-t border-ink/10 py-12 text-[15px] text-ink/50">
          — Stefan
        </footer>
      </main>
    </div>
  );
}
