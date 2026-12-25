import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, PackageCheck, Phone, Plug, Plus, ShieldCheck, Video } from "lucide-react";
import { phone, phoneLink, whatsapp } from "../lib/catalog";
import { ChatLink, WhatsAppIcon, Wordmark } from "./identity";

export const navigation = [
  ["Catalog", "#catalog"], ["Why LaptopWave", "#why-laptopwave"], ["How It Works", "#how-it-works"], ["FAQ", "#faq"],
];

const steps = [
  { title: "Pick your laptop", text: "Compare specs, condition and price. Send one laptop or your full cart to us on WhatsApp.", icon: BadgeCheck },
  { title: "Watch your exact unit", text: "See the laptop you’ll receive. Ask us to show the body, keyboard, ports and battery health on video.", icon: Video },
  { title: "Get sealed dispatch", text: "Once you approve the unit and confirm payment terms, we pack it for nationwide courier delivery in 2–3 days.", icon: PackageCheck },
];

const faqs = [
  {
    question: "What does Grade A+ Imported mean?",
    answer: "A previously owned imported laptop in clean cosmetic condition. Minor signs of use can vary by unit. Ask for a video of the body, screen, keyboard and ports, along with the exact battery reading, before you order.",
  },
  {
    question: "Will I get the original charger?",
    answer: "Yes. The original manufacturer charger is included. Ask us to show it in the exact-unit video so you can verify what will ship.",
  },
  {
    question: "Do you offer COD or require an advance?",
    answer: "Ask us to confirm COD availability for your city. The courier, destination and order determine whether COD or a token advance is available. We confirm the delivery charge, any advance and the remaining amount on WhatsApp before dispatch.",
  },
  {
    question: "How do I claim the 15-day checking warranty?",
    answer: "Call or WhatsApp Shan Electronics within 15 days of delivery. Share your order details, model and a short description or video of the issue. We’ll confirm eligibility and explain the inspection or return steps before you send the laptop.",
  },
];

const socials = [
  ["Facebook", "https://www.facebook.com/laptopwavepk"],
  ["Instagram", "https://www.instagram.com/laptopwavepk/"],
  ["TikTok", "https://www.tiktok.com/@laptopwavepk"],
];

export function BuyerGuide() {
  return (
    <>
      <section className="ordering section-band" id="how-it-works" aria-labelledby="ordering-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="ordering-title">How nationwide ordering works</h2>
            <p>From our shop in Bhakkar to your door.</p>
          </div>
          <ol className="steps">
            {steps.map(({ title, text, icon: Icon }) => (
              <li key={title}>
                <div className="step-marker"><Icon size={23} strokeWidth={1.6} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container shop-section" id="why-laptopwave" aria-labelledby="shop-title">
        <div className="shop-panel">
          <div className="shop-address">
            <MapPin className="shop-pin" size={34} strokeWidth={1.55} />
            <h2 id="shop-title">Backed by<br />Shan Electronics</h2>
            <address>Madina Market, Bhakkar<br />Punjab, Pakistan</address>
            <div className="shop-actions">
              <a className="button button-outline" href={phoneLink}><Phone size={17} /> {phone}</a>
              <ChatLink className="button button-green"><WhatsAppIcon /> WhatsApp the shop</ChatLink>
            </div>
          </div>
          <div className="shop-proofs">
            <div>
              <ShieldCheck size={25} strokeWidth={1.6} />
              <div><h3>15-Day Checking Warranty</h3><p>Check the laptop when it arrives. Contact our Bhakkar shop within 15 days of delivery if you notice a fault.</p></div>
            </div>
            <div>
              <Plug size={25} strokeWidth={1.6} />
              <div><h3>Original Charger Guarantee</h3><p>Every laptop includes its original manufacturer charger. Ask to see it in your exact-unit video.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="container faq" id="faq" aria-labelledby="faq-title">
        <div className="section-heading">
          <h2 id="faq-title">Buyer FAQ</h2>
          <p>Need help with a particular laptop?</p>
          <ChatLink href={whatsapp("Hi LaptopWave, I have a question about choosing or ordering a laptop.")} className="text-link">Ask us on WhatsApp <ArrowUpRight size={16} /></ChatLink>
        </div>
        <div className="faq-list">
          {faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Wordmark />
          <p>Laptops for work, study and play, available across Pakistan through Shan Electronics.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="footer-contact">
          <h2>Visit or call</h2>
          <address>Shan Electronics<br />Madina Market, Bhakkar<br />Punjab, Pakistan</address>
          <a href={phoneLink}>{phone}</a>
          <ChatLink><WhatsAppIcon size={16} /> WhatsApp</ChatLink>
        </div>
        <div className="footer-social">
          <h2>@laptopwavepk</h2>
          <ul aria-label="Social platforms">{socials.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© LaptopWave · laptopwave.pk</span><Link href="/admin">Admin</Link>
        <a className="text-link" href="#top">Back to top <ArrowRight size={15} className="-rotate-90" /></a>
      </div>
    </footer>
  );
}
