import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, Check, Menu, X } from "lucide-react";
import { siteConfig } from "./siteConfig";
import "./styles.css";
import "./updates.css";

const nav = [["Buy", "#buyers"], ["Sell", "#sellers"], ["Areas", "#areas"], ["About", "#about"]];

function Button({ href, children, variant = "primary", className = "" }) {
  return <a className={`button button--${variant} ${className}`} href={href}>{children}<ArrowRight size={18} aria-hidden="true" /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <a className="brand" href="/" aria-label="Maya Lopez home"><strong>Maya Lopez</strong><span>Turpin Realtors</span></a>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? "nav nav--open" : "nav"} aria-label="Main navigation">
      {nav.map(([label, href]) => <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav__cta" href="/book">Book a Call</a>
    </nav>
  </header>;
}

function Hero() {
  return <section className="hero" id="top"><div className="hero__copy">
    <h1>Buying or Selling in North Central New Jersey?</h1>
    <p>Talk with Maya before you make your next move. Get local guidance on pricing, neighborhoods, timing, and your next best step.</p>
    <div className="actions"><Button href="/book">Book a Free 15-Minute Call</Button><Button href="#contact" variant="outline">Get a Home Value Review</Button></div>
    <small>Maya Lopez <i /> Turpin Realtors <i /> North Central New Jersey Real Estate</small>
  </div><div className="hero__media"><img src="/images/maya-lopez-headshot.png" alt="Maya Lopez, Sales Associate with Turpin Realtors" /></div></section>;
}

const transactions = [
  { place: "Mendham Boro", price: "$999,000", role: "Sold by Maya", detail: "307 Hilltop Rd" },
  { place: "West Orange", price: "$725,000", role: "Listed by Maya", detail: "10 Highland Pl" },
  { place: "Randolph", price: "$600,000", role: "Sold by Maya", detail: "3 Lookout Rd" },
  { place: "Wharton", price: "$399,999", role: "Listed and sold by Maya", detail: "Commercial · 1–3 S Main St" },
];

function Transactions() {
  return <section className="transactions" aria-labelledby="transactions-title"><div className="transactions__heading"><div><span>Verified Turpin record</span><h2 id="transactions-title">Experience You Can See</h2></div><p>Maya’s public Turpin archive reflects residential and commercial experience across Morris County and surrounding North Jersey communities, representing clients on both sides of the transaction.</p></div><div className="transaction-list">{transactions.map((item) => <article key={item.detail}><div><small>{item.place}</small><h3>{item.detail}</h3></div><div><small>Offered at</small><strong>{item.price}</strong></div><p>{item.role}</p></article>)}</div><div className="transactions__footer"><p>Selected public records shown. “Offered at” reflects the public listing price, not a represented closing price.</p><Button href={siteConfig.soldProperties} variant="outline">View Maya’s Full Turpin Archive</Button></div></section>;
}

function Services() {
  return <section className="services" aria-label="Buyer and seller services">
    <article id="buyers"><span>For Buyers</span><h2>Find the Right Home With Local Guidance</h2><p>From understanding neighborhoods to preparing a competitive offer, Maya helps buyers navigate the North Central New Jersey market with clarity and confidence.</p><Button href="/book?interest=buying" variant="forest">Schedule a Buyer Consultation</Button></article>
    <article id="sellers"><span>For Sellers</span><h2>Thinking About Selling? Start With a Local Market Review.</h2><p>Before you list, get a realistic view of your home’s value, buyer demand, preparation opportunities, and timing in today’s market.</p><Button href="#contact">Get a Free Home Value Review</Button></article>
  </section>;
}

const reasons = ["Local North Central New Jersey market guidance", "Backed by Turpin Realtors", "Personalized buyer and seller strategy", "Clear communication from first conversation to closing", "Support for homeowners, families, relocations, and first-time buyers"];

function Trust() { return <section className="trust"><h2>Why Work With Maya</h2><div className="trust__grid">{reasons.map((x) => <div key={x}><Check aria-hidden="true" /><p>{x}</p></div>)}</div></section>; }

function Process() { return <section className="process"><h2>Your Next Step Is Simple</h2><div className="steps"><div><b>1.</b><h3>Book a quick call</h3><p>Pick a time that works for you.</p></div><div><b>2.</b><h3>Share your goals</h3><p>Tell Maya what you’re planning.</p></div><div><b>3.</b><h3>Get a clear plan</h3><p>Leave with practical next steps.</p></div></div><Button href="/book" variant="forest">Let’s Get Started</Button></section>; }

function About() { return <section className="about" id="about"><div><h2>Local Guidance.<br />A Personal Approach.</h2><p>After 15 years living across Essex County communities and six years residing in Morris County, Maya brings lived local perspective to every conversation.</p><p>Her Bachelor’s degree in Business and background in family-business and property management sharpened the organization, attention to detail, problem-solving, and transaction guidance she now brings to buyers and sellers.</p><p>As a Turpin Realtors Sales Associate, Maya is committed to clear communication and personal attention from the first conversation through closing.</p><div className="about__proof"><span>NJ License #{siteConfig.license}</span><a href={siteConfig.forbesProfile}>Forbes Global Properties profile <ArrowRight size={16} /></a></div></div><img src="/images/maya-lopez-headshot.png" alt="Maya Lopez, Turpin Realtors Sales Associate" /></section>; }

function ContactForm() {
  const [status, setStatus] = useState("");
  async function submit(event) {
    event.preventDefault(); setStatus("");
    if (!siteConfig.contactEndpoint) { setStatus("This form is ready, but its delivery endpoint still needs to be connected before launch."); return; }
    const response = await fetch(siteConfig.contactEndpoint, { method: "POST", body: new FormData(event.currentTarget), headers: { Accept: "application/json" } });
    if (response.ok) { event.currentTarget.reset(); setStatus("Thank you. Your message was sent successfully."); } else setStatus("Your message could not be sent. Please try again.");
  }
  return <section className="contact" id="contact"><div className="contact__intro"><h2>Ask Maya a Question</h2><p>Share where you are in the process. Maya will follow up personally to help you identify your next best step.</p></div><form onSubmit={submit}>
    <label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
    <label>Are you buying, selling, or both?<select name="interest" defaultValue=""><option value="" disabled>Select one</option><option>Buying</option><option>Selling</option><option>Both</option><option>Relocating</option><option>Just exploring</option></select></label>
    <label>Town or area of interest<input name="area" placeholder="e.g. Randolph, Morristown, Chester" /></label><label>Timeline<select name="timeline" defaultValue=""><option value="" disabled>Select your timeline</option><option>0–3 months</option><option>3–6 months</option><option>6–12 months</option><option>More than a year</option><option>Not sure yet</option></select></label>
    <label className="wide">Message<textarea name="message" rows="5" placeholder="How can Maya help you?" /></label><button className="button button--forest wide" type="submit">Ask Maya a Question <ArrowRight size={18} /></button>{status && <p className="form-status wide" role="status">{status}</p>}
  </form></section>;
}

function BookingCTA() { return <section className="booking-cta"><h2>Ready to Talk Through Your Next Move?</h2><p>Whether you are ready now or planning ahead, Maya can help you understand your options.</p><Button href="/book" variant="forest">Book a Free 15-Minute Real Estate Strategy Call</Button></section>; }

function Footer() { return <footer><div className="footer__brand"><b>ML</b><span><strong>Maya Lopez</strong><small>Sales Associate / Turpin Realtors</small></span></div><div className="footer__contact"><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a><span>NJ License #{siteConfig.license}</span></div><nav aria-label="Footer links"><a href={siteConfig.instagram}>Instagram</a><a href={siteConfig.soldProperties}>Sold Properties</a><a href={siteConfig.profile}>Turpin Profile</a></nav><p>Turpin Realtors is an exclusive member of Forbes Global Properties. Forbes® is a registered trademark used under license. Contact-form delivery and booking-calendar integration remain pending configuration.</p></footer>; }

function Home() { return <><Header /><main><Hero /><Services /><Trust /><Transactions /><Process /><section className="areas" id="areas"><img src="/images/north-jersey-communities.png" alt="North Central New Jersey communities including Randolph, Boonton, and Morris County" /><div><h2>North Central New Jersey, Close to Home</h2><p>Local guidance for Randolph, Morris County, Boonton, Morristown, Chester, Mendham, and nearby communities—grounded in what matters to your move.</p><a className="text-link" href={siteConfig.phoneHref}>Call Maya at {siteConfig.phoneDisplay} <ArrowRight size={17} /></a></div></section><About /><BookingCTA /><ContactForm /></main><Footer /></>; }

function Book() { return <><Header /><main className="book"><header><h1>Schedule a Free 15-Minute Real Estate Strategy Call</h1><p>Use this quick call to ask questions, discuss your goals, and understand your next best step in the North Central New Jersey market.</p></header><section className="embed"><h2>Choose a Time That Works for You</h2>{siteConfig.bookingEmbedUrl ? <iframe src={siteConfig.bookingEmbedUrl} title="Book a call with Maya Lopez" /> : <div className="embed__placeholder"><p><strong>Booking calendar ready to connect</strong></p><p>Add Maya’s Calendly or Google Calendar scheduling URL to <code>VITE_BOOKING_EMBED_URL</code>. The calendar will appear here automatically.</p><Button href="/#contact" variant="forest">Ask Maya a Question</Button></div>}</section><section className="book__expect"><h2>What We’ll Cover</h2><p>Your goals and timing</p><p>Questions about buying, selling, or relocating</p><p>A clear, practical next step</p></section></main><Footer /></>; }

const isBook = window.location.pathname.replace(/\/$/, "") === "/book";
createRoot(document.getElementById("root")).render(<React.StrictMode>{isBook ? <Book /> : <Home />}</React.StrictMode>);
