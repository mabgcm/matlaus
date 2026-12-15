import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Building a Professional Presence Online | Matlaus",
  description:
    "A professional presence that gets you found online rests on one clear page, content that answers real buyer questions, and technical basics done properly. Here is the Matlaus approach, and why we work with Rav Link on web and SEO.",
  openGraph: {
    title: "Building a Professional Presence Online: What Actually Gets You Found",
    description:
      "One clear promise, public answers to real questions, and the technical basics — the three layers of a professional presence that search engines and AI tools can actually find.",
    url: "https://www.matlaus.com/blog/building-a-professional-presence-online",
    type: "article",
  },
};

const faqs = [
  {
    question: "Do I need a blog to be found online?",
    answer:
      "Not a blog for its own sake — but you do need pages that answer the questions your buyers actually ask. A small set of clear, specific articles usually outperforms a large archive of generic posts, because search engines and AI answer tools cite pages that state useful facts directly.",
  },
  {
    question: "What is GEO, and how is it different from SEO?",
    answer:
      "GEO — generative engine optimization — is about being quoted by AI answer tools, not just ranked by search engines. The work overlaps heavily with good SEO: clear structure, specific facts, and one topic per page. The difference is the reader: AI tools extract and cite passages, so direct, self-contained answers matter more than ever.",
  },
  {
    question: "How long does a new page take to appear in search results?",
    answer:
      "A technically healthy site with a sitemap is usually crawled within days, but stable rankings take weeks to months. Pages that answer a specific question well tend to surface first in AI answers and long-tail searches, then build broader visibility from there.",
  },
  {
    question: "What belongs on a consultant's homepage?",
    answer:
      "Four things: who you help, the outcome you create, proof that you have done it before, and one obvious next step. If a qualified buyer cannot repeat your offer back after thirty seconds on the page, the page is doing decoration, not positioning.",
  },
];

export default function ProfessionalPresenceArticle() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Matlaus home">
          <img className="logo-mark" src="/logo_light.png" alt="" />
          <span className="brand-name">MATLAUS</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="/#services">Services</a>
          <a href="/#results">Results</a>
          <a href="/#method">Method</a>
          <a href="/#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="/#contact">
          <Mail size={16} />
          Start a brief
        </a>
      </header>

      <article className="article-shell">
        <p className="eyebrow">Insights</p>
        <h1>Building a Professional Presence Online: What Actually Gets You Found</h1>
        <p className="article-lede">
          A professional presence that gets you found online rests on three things: one clear page
          that says who you help and how, content that answers the questions your buyers type into
          Google and AI tools, and the technical basics — a fast site, a working sitemap, and
          consistent details everywhere your name appears. Everything else is decoration.
        </p>

        <h2>Start with one clear promise</h2>
        <p>
          Most professional websites fail before design even starts: they describe activities
          instead of outcomes. &ldquo;Strategy, campaigns, consulting&rdquo; could be anyone. A
          homepage that gets remembered — and repeated back to you in sales calls — names the
          buyer, the problem, and the result in the first screen. That single promise then becomes
          the spine for everything else: your services, your proof, and the content you publish.
        </p>
        <p>
          This matters more now because your first reader is often not a person. Search engines and
          AI assistants summarize your site before a buyer ever visits it. If the summary they
          build is vague, you are invisible in the exact moment a decision is being shortlisted.
        </p>

        <h2>Answer real questions, in public</h2>
        <p>
          The second layer is content, but not content marketing in the volume sense. Buyers ask
          specific questions before they spend money: what something costs, how long it takes, what
          can go wrong, how a process works. Publishing direct answers to those questions — one
          question per page, facts first, no throat-clearing — is what earns citations in AI
          answers and rankings for the long, specific searches that convert.
        </p>
        <p>
          This article is an example of the pattern: a direct answer at the top, sections a reader
          can scan, and questions answered in the same words a buyer would use. It is slower than
          posting daily and far more durable.
        </p>

        <h2>Get the technical basics right</h2>
        <p>
          The third layer is unglamorous and decisive. Pages must load fast on a phone. The site
          needs a sitemap that lists what actually exists. Your name, services, and contact details
          should read identically on your website, your LinkedIn, and your Google presence, so
          machines can connect them into one entity. None of this is advanced; all of it is
          routinely skipped, which is exactly why doing it works.
        </p>

        <h2>Why Matlaus works with Rav Link</h2>
        <p>
          Matlaus is a strategy practice, not a web studio — so for the build and search layer
          behind this site, we work with{" "}
          <a className="text-link" href="https://ravlink.ca/about">
            Rav Link
          </a>
          , a Canadian digital agency we collaborate with on web and SEO execution. The division
          of labour is deliberate: Matlaus owns positioning, messaging, and growth strategy; Rav
          Link handles the technical and search work that makes the strategy findable. Businesses
          that need that full stack in one place can start at{" "}
          <a className="text-link" href="https://ravlink.ca/">
            ravlink.ca
          </a>{" "}
          and judge the work by the same standard this article describes.
        </p>

        <h2>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <div className="faq-item" key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}

        <div className="article-cta">
          <h2>Pressure-test your own presence.</h2>
          <p>
            Send the market, the offer, and the current website. The reply is a clear first move,
            not a pitch deck.
          </p>
          <a className="primary-button" href="/#contact">
            Start a brief
            <ArrowRight size={18} />
          </a>
        </div>
      </article>

      <footer className="site-footer">
        <div className="footer-bottom">
          <span>© 2026 Matlaus. All rights reserved.</span>
          <a href="/">Back to home</a>
        </div>
      </footer>
    </main>
  );
}
