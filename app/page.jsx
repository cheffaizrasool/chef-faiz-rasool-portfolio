'use client';
import { useEffect, useState } from 'react';

const COMPANY = 'GenZ Hospitality';
const PHONE = '+92 321 5320492';
const WA = 'https://wa.me/923215320492?text=Hello%20Chef%20Faiz%2C%20I%20would%20like%20to%20discuss%20my%20restaurant%20project.';

const stats = [
  ['18+', 'years in professional kitchens'],
  ['3', 'countries: Pakistan, Saudi Arabia, Oman'],
  ['7+', 'years with Mövenpick Hotels & Resorts'],
  ['5+', 'years leading Chunk N Cheese']
];

const journey = [
  ['2007', 'Gymkhana Club, Faisalabad', 'Where the career began, learning the craft from the ground up.'],
  ['Pakistan hotels', 'Serena Faisalabad, Royal Palm Lahore, Avari Lahore', 'Fine-dining and banquet kitchens across leading hotels.'],
  ['7+ years', 'Mövenpick Hotels & Resorts, Saudi Arabia', 'Chef de Partie. International standards, hygiene and large-scale kitchen management.'],
  ['Kitchen Manager', 'White Castle Pakistan', 'Ran the kitchen, the team and the daily standards.'],
  ['Head Chef', 'Mac & Enzi, Riyadh and L’Avenue Park, Salalah, Oman', 'Full command of menu, staff and service in two countries.'],
  ['5+ years', 'Chunk N Cheese, Faisalabad', 'Quality Control Executive, R&D Chef, Kitchen Manager and QA/QC Manager.']
];

const skills = [
  ['Cooking', 'Hands-on practice from commis to head chef.'],
  ['Menu R&D', 'Dishes tested for taste, cost and consistency.'],
  ['Quality control', 'QA/QC systems that keep every plate the same.'],
  ['Staff training', 'Kitchen teams trained to work to one standard.'],
  ['Kitchen management', 'Workflow, hygiene and large-scale operations.'],
  ['Concept building', 'Restaurant ideas that work and make a profit.']
];

const services = [
  ['Menu development', 'Menus built around your concept, your guests and your costs.'],
  ['Recipe development', 'Tested, standardised recipes that taste the same every time they are cooked.'],
  ['Menu engineering', 'Find your best sellers and most profitable dishes, then shape the menu around them.'],
  ['Food costing', 'Exact cost per plate, so every dish is priced to protect your margin.'],
  ['Kitchen setup and workflow', 'Layouts and stations that keep service fast and safe.'],
  ['Quality control and hygiene', 'QA/QC routines so every plate meets the same standard.'],
  ['Inventory management', 'Stock control, par levels and waste tracking so nothing is over-ordered or lost.'],
  ['POS system setup', 'Choosing and configuring the right POS so orders, billing and sales reports run smoothly.'],
  ['Vendor arrangement', 'Reliable suppliers at fair prices, arranged and negotiated for your kitchen.'],
  ['Packaging', 'Food packaging that keeps dishes fresh, travels well and looks good at the door.'],
  ['Staff uniform design', 'Clean, practical kitchen and service uniforms that match your brand.'],
  ['Brand design', 'Logo, colours and look that make your restaurant easy to recognise and remember.'],
  ['Staff hiring and training', 'Kitchen teams trained to work to one standard.'],
  ['Concept and launch support', 'Hands-on help from first idea to opening day.']
];

const projects = [
  ['Habbits', 'Consultancy project', 'A fresh concept shaped from the first idea to the first plate. Menu, flavour and kitchen flow, all built to keep guests coming back.', ['Concept building', 'Menu development', 'Kitchen workflow']],
  ['Double Restaurant', 'Consultancy project', 'Bold flavours, a sharp menu and a kitchen that runs like clockwork. Made to look good on the plate and on the balance sheet.', ['Menu engineering', 'Food costing', 'Staff training']],
  ['Eat Up Restaurant', 'Consultancy project', 'Comfort food done properly: crave-worthy dishes, steady quality and a team trained to serve every plate the same way.', ['Recipe development', 'Quality control', 'Staff training']],
  ['Crumbits Restaurant', 'Consultancy project', 'Small bites with big personality. Recipes tested and refined until every crumb tastes as good as it sounds.', ['Recipe development', 'Packaging', 'Brand design']],
  ['Desi Table', 'Gujranwala, Pakistan', 'Honest desi flavours served the way a family table should be: generous, familiar and cooked the same great way every single night.', ['Recipe development', 'Food costing', 'Vendor arrangement', 'Staff training']],
  ['Marinara', 'Gujranwala, Pakistan', 'A kitchen built around fire, sauce and timing. We set up the stations, the menu and the standards so every plate leaves the pass looking right.', ['Kitchen equipment', 'Kitchen setup', 'Menu development', 'Staff uniform design']],
  ['Tao Pan', 'Lahore, Pakistan', 'A sharp, modern kitchen with a pace to match. Fast service, tight cost control and a brand that looks as good as the food tastes.', ['Menu engineering', 'POS system', 'Inventory', 'Brand design']],
  ['Jade Cafe', 'Gujranwala & Multan, Pakistan', 'One cafe, two cities, one standard. We built the systems and the training that make both branches taste and feel exactly alike.', ['Staff training', 'POS system', 'Inventory', 'Brand design', 'Packaging']],
  ['Nisa Sultan', 'Gujranwala, Pakistan', 'A restaurant with a royal sense of occasion. Every detail, from the menu to the uniforms, was shaped to feel special from the first greeting.', ['Menu development', 'Staff uniform design', 'Brand design', 'Vendor arrangement']],
  ['Mastani By Jade Cafe', 'Multan, Pakistan', 'A sweet new chapter for the Jade family. A playful brand, a menu made to be shared and packaging that guests want to take home and photograph.', ['Concept building', 'Recipe development', 'Packaging', 'Brand design', 'Kitchen equipment']],
  ['Chunk N Cheese', 'Faisalabad, Pakistan', 'Five-plus years as Quality Control Executive, R&D Chef, Kitchen Manager and QA/QC Manager: new recipes, tight standards and a kitchen led from the front.', ['QA/QC', 'Recipe R&D', 'Kitchen management']],
  ['L’Avenue Park', 'Salalah, Oman', 'Head Chef in the heart of Oman, leading the kitchen, the menu and the team with international standards.', ['Menu leadership', 'Staff training', 'Kitchen operations']]
];

// [name, role, initials]
// [name, role, photo, focus point so the face sits nicely in the arch]
const team = [
  ['Abdul Qadeer', 'Culinary Director', '/abdulqadeer.jpg', '50% 12%'],
  ['M Naqash', 'Head of Accounts & Business', '/naqash.jpg', '50% 22%'],
  ['Zia Ur Rehman', 'Procurement Manager', '/zia.jpg', '50% 15%'],
  ['M Awais Nabeel', 'Software Engineer', '/awais.jfif', '50% 25%']
];

export default function Home() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const links = [['About', '#about'], ['Journey', '#journey'], ['Skills', '#skills'], ['Consultancy', '#consultancy'], ['Team', '#team'], ['Contact', '#contact']];

  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">{COMPANY}</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
        <nav className={open ? 'open' : ''}>
          {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
          <a className="btn sm" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="kicker">{COMPANY} · Chef and hospitality consultant</p>
            <h1><span>Chef</span><span>Faiz</span><span>Rasool</span></h1>
            <p className="lead">Eighteen years across the kitchens of Pakistan, Saudi Arabia and Oman. Now, with {COMPANY}, helping restaurant owners build concepts that work, taste great and make a profit.</p>
            <div className="cta">
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
              <a className="btn ghost" href="#journey">See my journey</a>
            </div>
          </div>
          <div className="hero-photo">
            <div className="arch"><img src="/faiz-rasool.jpg" alt="Chef Faiz Rasool in his black chef jacket, smiling with arms crossed" /></div>
            <div className="badge"><b>18+</b><small>years of<br />experience</small></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true"><div>
          {[0, 1].map((i) => <span key={i}>Menu R&D · Quality control · Staff training · Kitchen management · Concept building · </span>)}
        </div></div>

        <section id="about" className="sec">
          <div className="wrap two">
            <h2 className="rv">From commis to head chef</h2>
            <div className="rv">
              <p>Chef Faiz began in 2007 at Gymkhana Club, Faisalabad, and went on to Serena Hotels Faisalabad, Royal Palm Lahore and Avari Hotel Lahore.</p>
              <p>He then spent more than seven years with Mövenpick Hotels & Resorts in Saudi Arabia as Chef de Partie, where he learned international standards, hygiene and large-scale kitchen management.</p>
              <p>Today, as CEO and Co-Founder of {COMPANY}, he brings that international, hands-on experience to restaurant owners who want a concept that works.</p>
            </div>
          </div>
          <div className="wrap stats">
            {stats.map(([n, l]) => (<div className="stat rv" key={l}><b>{n}</b><span>{l}</span></div>))}
          </div>
        </section>

        <section id="journey" className="sec dark">
          <div className="wrap">
            <h2 className="rv">The journey</h2>
            <ol className="tl">
              {journey.map(([a, b, c]) => (
                <li className="rv" key={b}><em>{a}</em><h3>{b}</h3><p>{c}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" className="sec">
          <div className="wrap">
            <h2 className="rv">What I bring to a kitchen</h2>
            <div className="grid">
              {skills.map(([t, d]) => (<article className="skill rv" key={t}><h3>{t}</h3><p>{d}</p></article>))}
            </div>
          </div>
        </section>

        <section id="consultancy" className="sec camel">
          <div className="wrap">
            <div className="two">
              <h2 className="rv">Hospitality consultancy</h2>
              <div className="rv">
                <p className="big">Restaurant concepts that actually work, taste great and make profit.</p>
                <p>I work alongside owners and kitchen teams to turn an idea into a kitchen that runs well every day.</p>
              </div>
            </div>

            <h3 className="sub rv">Services We provide</h3>
            <div className="svc">
              {services.map(([t, d], i) => (
                <article className="svc-card rv" key={t} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                  <span className="dot" aria-hidden="true" />
                  <h4>{t}</h4>
                  <p>{d}</p>
                </article>
              ))}
            </div>

            <h3 className="sub rv">Projects and restaurants</h3>
            <div className="proj">
              {projects.map(([n, tag, d], i) => (
                <article className="proj-card rv" key={n} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                  <div className="mono" aria-hidden="true">{n[0]}</div>
                  <div>
                    <h4>{n}</h4>
                    <small>{tag}</small>
                    <p>{d}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="team" className="sec team">
          <div className="wrap">
            <div className="team-head rv">
              <h2>The team behind {COMPANY}</h2>
              <p>Kitchen, finance, sourcing and technology, working together so your restaurant runs well from day one.</p>
            </div>

            <div className="org">
              <article className="founder rv">
                <div className="f-arch"><img src="/faiz-rasool.jpg" alt="Faiz Rasool, CEO and Co-Founder of GenZ Hospitality" /></div>
                <h3>Faiz Rasool</h3>
                <p className="f-role">CEO &amp; Co-Founder</p>
              </article>

              <div className="stem" aria-hidden="true" />

            <div className="members rv">
  {team.map(([name, role, photo, focus]) => (
    <article className="member" key={name}>
      <div className="m-arch">
        <img src={photo} alt={`${name}, ${role} at ${COMPANY}`} style={{ objectPosition: focus }} />
      </div>
      <h4>{name}</h4>
      <p>{role}</p>
    </article>
  ))}
</div>
            </div>
          </div>
        </section>

        <section id="contact" className="sec dark">
          <div className="wrap contact rv">
            <h2>Let’s build your next kitchen</h2>
            <p className="lead">Tell me about your restaurant and I will reply on WhatsApp.</p>
            <a className="btn big-btn" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE}</a>
            <p className="loc">{COMPANY} · Based in Faisalabad, Pakistan</p>
          </div>
        </section>
      </main>

      <footer className="foot">© {new Date().getFullYear()} {COMPANY}</footer>
      <a className="fab" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 2C6.5 2 2 6.3 2 11.6c0 1.9.6 3.6 1.6 5.1L2 22l5.5-1.5c1.3.6 2.8 1 4.5 1 5.5 0 10-4.300 10-9.700S17.500 2 12 2Z"/><circle cx="8" cy="11.600" r="1.200" fill="#F2E8D5"/><circle cx="12" cy="11.600" r="1.200" fill="#F2E8D5"/><circle cx="16" cy="11.600" r="1.200" fill="#F2E8D5"/></svg>
      </a>
    </>
  );
}