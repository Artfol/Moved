import type { Metadata } from "next";
import type { ReactNode } from "react";
import FaqAccordion from "./components/faq-accordion";

export const metadata: Metadata = {
  title: "What is Artiss?",
  description:
    "Artfol and Artiss Shop are joining forces to become Artiss.com in Q1 2027. What's happening, why, and what it means for your account.",
};

// Same editorial design as the root announcement: each section is a row with
// the heading in a narrow left column and the copy in a wide right one, under
// a hairline rule. The FAQ is the last row on this version.
// Paragraphs in [square brackets] are unfinished draft notes and render muted
// so they're easy to spot while writing.
// The year-by-year strip under "The roadmap": huge year, bold title, short
// blurb, with the image on the opposite side each row. A row with an `image`
// fills a square frame (cropped with object-cover); without one it shows a
// 16:10 tone-block placeholder.
const years: {
  year: string;
  title: string;
  text: ReactNode;
  image?: string;
  /** Grayed footnote under the photo. */
  caption?: string;
}[] = [
  {
    year: "2020",
    title: "Artfol as an idea",
    text: "After years of being part of the Instagram art community, sharing my work and connecting with fellow artists, I began to realize there was a real need for a different kind of platform, one built specifically for artists and their communities. That's where the idea for Artfol was born: a human-centered space where artists can connect, support one another, take part in creative challenges, and make meaningful friendships. A platform that puts community first, rather than focusing on likes and follower counts.",
    image: "/images/timeline-2020.png",
    caption: "Early prototype, taken on 8.24.2020",
  },
  {
    year: "2021",
    title: "Artfol launches",
    text: "Artfol launched on iOS and Android, reaching #17 in the Social Networking app charts and gaining significant traction across social media. However, the surge in popularity came with its challenges. The high volume of traffic led to several server issues, and scaling our infrastructure to meet the sudden demand proved to be a major challenge.",
    image: "/images/timeline-2021.png",
    caption: "Screenshots taken from Artfol during 2021 launch",
  },
  {
    year: "2022",
    title: "Artfol Web",
    text: "We finally brought Artfol to the browser, making the platform more accessible and uploading artwork easier than ever. With roughly half of all artwork being uploaded through the website, it quickly became an important part of how the community shared their creativity.",
    image: "/images/timeline-2022.png",
    caption: "Artfol website closed beta, 20.12.2022",
  },
  {
    year: "2023",
    title: "Foley joins Artfol",
    text: "Foley arrives as Artfol’s official mascot! Inspired by Artfol’s original theme color (#EC7480), Foley was chosen to represent our community. The first version was created by Rikowski, and now Xenorha is bringing Foley to life with beautiful new illustrations!",
    image: "/images/timeline-2023.png",
    caption: "Original Foley illustration by Rikowski, 18.07.2023",
  },
  {
    year: "2024",
    title: "Launching a brand new app",
    text: "2024 was a fresh start for Artfol. After using the same codebase since 2020, it was time to build a brand-new mobile app. It was also a valuable learning journey for me as a software engineer. Alongside the relaunch, we began reaching out to brands and secured our first major partnership with XP-Pen!",
    image: "/images/timeline-2024.png",
    caption: "Promotional post for new app 31.08.2024",
  },
  {
    year: "2025",
    title: "Hosting the Global Comic Awards",
    text: "Being able to host the Global Comic Awards in collaboration with Clip Studio Paint was so exciting! It was a huge honor to be able to celebrate the incredible talent of comic artists from around the world, and we ended up getting over 900 entries!",
    image: "/images/timeline-2025.png",
    caption: "Global Comic Awards 01.09.2025",
  },
  {
    year: "2026",
    title: "More events, more features",
    text: "Our goal this year was to host more events and collaborations, which we did, working with Clip Studio Paint again, as well as hosting a contest with Lollipopins and launching a campaign with Vograce. We also upped our social media content, creating more Foley illustrations and engaging more with our followers.",
    image: "/images/timeline-2026.png",
    caption: "Posts and events shared on @artfolapp",
  },
  {
    year: "2027",
    title: "Artfol and Artiss Shop become Artiss.com",
    text: "In Q1 2027 the two platforms come together as one: a place to share your work, grow an audience and earn from what you make.",
  },
];

// The FAQ, rendered by ./faq-accordion as a one-at-a-time accordion. An answer
// may end in a link; `link` renders after the answer text, styled like the
// hero's Kezui link.
const faqs: {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}[] = [
  {
    question: "When does Artiss.com launch?",
    answer:
      "Artfol and Artiss Shop come together as Artiss.com in Q1 2027. You'll get plenty of notice before anything changes.",
  },
  {
    question: "Will you still be in charge of the platform?",
    answer:
      "Yes. I'll keep leading development of the platform just as I have for the past few years, now with a bigger team behind it.",
  },
  {
    question: "Are the terms or community guidelines changing?",
    answer: "No, everything stays exactly as it is.",
  },
  {
    question: "Will my account and everything on it carry over?",
    answer:
      "Yes. Your artwork, profile, followers and features all carry over untouched. Log in with your existing account and pick up right where you left off.",
  },
  {
    question: "Do I have to sell anything?",
    answer:
      "Not at all. Print-on-demand is there if you want it, and nothing about sharing your work and taking part in the community depends on it.",
  },
  {
    question: "What will happen to Prisma?",
    answer:
      "Prisma isn't going anywhere! We'll be keeping the subscription while adding more benefits, including custom profile backgrounds and early access to upcoming features like Print on Demand.",
  },
  {
    question: "If I'm a free user, will I get any new features?",
    answer:
      "Absolutely! We're bringing wallpapers to free users for the first time, alongside more profile colors and improved editing tools, giving everyone more ways to personalise their profiles.",
  },
  {
    question: "Are groups coming back?",
    answer:
      "Yes! Groups are returning early next year, alongside the return of fan-favorite features like drafts.",
  },
  {
    question: "What happens to Foley?",
    answer:
      "Foley is coming with us! We've have some new illustration around the site as well as old ones, see if you can spot them all!",
  },
  {
    question: "I have feedback or thoughts, where can I leave them?",
    answer: "We welcome any and all feedback, especially in the early stages of the migration. Your comments and ideas will help shape what Artiss.com becomes.",
    link: { label: "Leave them here", href: "#" },
  },
];

const sections: {
  heading: string;
  /** Lead line above the copy, set larger than body text. */
  subheading?: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Copy that follows the bullet list. */
  afterBullets?: string[];
  /** Pill button rendered after the copy. */
  cta?: { label: string; href: string };
  /** Sign-off line, set in the display face. */
  signoff?: string;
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
      "Artfol started as a passion project after I'd spent a decade on Instagram. What really pushed me to build it was art challenges. I joined plenty myself, but I always thought there had to be a better way to take part in them without relying on hashtags.",
      "Back in 2020, there wasn't really a social platform built for artists. Everyone I knew wanted somewhere to go that wasn't Instagram or Twitter. They wanted a place where sharing your work, joining challenges and being discovered weren't at the mercy of an algorithm built for something else. So I made one.",
      "Since then, we've grown into a community of over 500,000 registered users, with thousands of community challenges and millions of artworks shared. Seeing the artwork, the friendships and the little corners of the community you've built here has been one of the coolest things I've ever been able to experience. I'm so grateful to everyone who's been a part of it.",
    ],
  },
  {
    heading: "What's happening",
    paragraphs: [
      "For a while now, I've been thinking a lot about what comes next for Artfol and how we can do more to support our community.",
      "Over the past few months, I've been speaking with the founder of Artiss Shop, a platform some of you may already be familiar with. They help artists earn from their artwork by giving them the tools and support to launch their own merchandise collections.",
      "The more we spoke, the more we realised that we'd both been working towards the same goal in different ways: supporting artists. We felt that by bringing our two platforms together, we could do so much more for both of our communities.",
      "So today, I'm really excited to announce that in Q1 2027, Artfol and Artiss Shop will be joining forces, combining our two platforms to become Artiss.com.",
    ],
  },
  {
    heading: "What does this mean for Artfol?",
    paragraphs: [
      "Artiss.com will be an evolution of Artfol, with all of your existing artwork, profiles, followers and features carrying over, and remaining untouched.",
      "Everything you know and love about Artfol will remain at the heart of the platform — you'll still be able to share your art, discover new people, join challenges and meet other creatives, with even more features to come, including new ways to earn from your artwork if you want to.",
      "I will also continue to lead the development of the platform just as I have over the past few years, but what's exciting is that we now have a bigger team and more resources to make it even better and build the things you've been asking for, including:",
    ],
    bullets: [
      "Upgraded infrastructure for a faster, more reliable platform",
      "More ways to customise your profile and express yourself",
      "Better ways to discover artists and be discovered",
      "More community events and challenges",
      "A better, more active Discord",
    ],
    afterBullets: [
      "And this is just the beginning. I really want you all to be a part of shaping what Artiss.com becomes. Your ideas and feedback have always been an important part of building Artfol, and that's something we will carry forward.",
    ],
  },
  {
    heading: "Why Artiss Shop?",
    paragraphs: [
      "Having spent quite a bit of time speaking with the founder of Artiss Shop, I've realised how much we share in our values, our passion for supporting artists and our vision for what we can build together.",
      "What makes this such a good fit is how well our two platforms complement each other. While Artfol has focused on building a community for artists, Artiss Shop has spent the past three years helping artists make a living from their art. They help artists sell prints, clothing and accessories, taking care of everything from setting up their shops to production and shipping. It's something I've wanted to bring to Artfol for a long time, but it would have taken me years to build from scratch.",
      "Artiss Shop also works with artists who have a combined following of over 10 million. By bringing our communities together, we hope to welcome many more artists and art lovers to the platform, creating more opportunities for everyone here to connect, grow and have their work discovered.",
    ],
  },
  {
    heading: "Becoming Artiss.com",
    paragraphs: [
      "As our two platforms come together, we've decided to bring both Artfol and Artiss Shop under one shared identity. This means Artfol will take on a new name and look as Artiss.com.",
      "Artfol has been a big part of my life since 2020, and I know it's become a familiar and special place for many of you over the years. I understand that a new name might take some getting used to, but I'm really excited to give the platform a fresh look while keeping everything that makes Artfol special.",
      "I also want to reiterate that your account, artwork, followers and everything you've built on Artfol will still be there. You'll be able to log in with your existing account and pick up right where you left off.",
      "And of course, Foley is coming with us too! We're already looking at some fun ways to bring them into the new design.",
    ],
  },
  {
    heading: "Bringing you more features",
    paragraphs: [
      "With a bigger team and more resources, we're able to work on a lot more features for the platform. One of the things we're really excited about is bringing print-on-demand to Artiss.com, giving you the ability to launch your own shop and sell everything from art prints and stickers to clothing and accessories, with production and shipping taken care of for you. This will take some time to fully release, but it's something we're really looking forward to.",
      "There's also a lot coming to the social side of the platform. I'm especially excited about the customisation we've built for the new site. You'll get full profile customisation, so you can rearrange, hide and organise your tabs however you like. This includes introducing more colors and wallpapers for free users, and the ability for Prisma users to upload any wallpaper they choose. We'll also be bringing back some old features like groups, drafts, categories and much more!",
      "There's a lot more in the works, and you can find more of what we're planning in the roadmap below.",
    ],
  },
  {
    heading: "The new look",
    imageGrid: true,
  },
  {
    heading: "Help us build Artiss.com",
    subheading: "Early access is now open!",
    paragraphs: [
      "You don't have to wait until the official launch to see what we've been working on. Early access is now open, and you can try out the new platform using your existing Artfol account.",
      "This is still the early days of Artiss.com, and we really want to build it with you. We've added a feedback form to the new site, so please use it to tell us what's working, what's broken and what you'd like to see next. We read every submission, and your feedback will help shape what the platform becomes.",
      "Thank you for being a part of Artfol's journey so far. I'm really excited about what comes next, and I can't wait to share it with you all.",
    ],
    cta: { label: "Try the early access", href: "https://artiss.com" },
    signoff: "— Stefan",
  },
  {
    heading: "FAQ",
    faq: true,
  },
  {
    heading: "The roadmap",
    paragraphs: ["Here's how we got here, and where we're heading next."],
    timeline: true,
  },
];

// Brand tones the placeholder images cycle through.
const TONES = ["bg-pink", "bg-periwinkle", "bg-cream", "bg-yellow"];

// Draft notes wrapped in [brackets] render muted and italic so they can't be
// mistaken for finished copy.
function isDraftNote(text: ReactNode) {
  return (
    typeof text === "string" && text.startsWith("[") && text.endsWith("]")
  );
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
              . Over the past few years, we've built something really special
              together with Artfol. Today, I'm excited to share what we've been
              working on and what the next chapter holds for our community.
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
              {section.subheading ? (
                <p className="font-display text-2xl tracking-tight">
                  {section.subheading}
                </p>
              ) : null}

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

              {section.afterBullets?.map((text) => (
                <Copy key={text} text={text} />
              ))}

              {section.cta ? (
                <div className="pt-1">
                  <a
                    href={section.cta.href}
                    className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-paper transition-transform hover:scale-105"
                  >
                    {section.cta.label}
                  </a>
                </div>
              ) : null}

              {section.signoff ? (
                <p className="font-display text-xl tracking-tight text-ink/70">
                  {section.signoff}
                </p>
              ) : null}

              {section.faq ? <FaqAccordion items={faqs} /> : null}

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

        {/* The letter signs off in the early-access section, so the foot of
            the page just closes the last rule. */}
        <div className="border-t border-ink/10 py-12" />
      </main>
    </div>
  );
}
