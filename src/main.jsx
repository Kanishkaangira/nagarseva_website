import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import logo from './assets/nagarseva-mark.svg';
import homeShot from './assets/home-screen.jpg';
import reportShot from './assets/report-screen.jpg';
import reportsShot from './assets/my-reports-screen.jpg';
import profileShot from './assets/profile-screen.jpg';
import './styles.css';

const screens = [
  { name: 'Home', image: homeShot, caption: 'Your city at a glance', copy: 'Start a report, find services, and see recent city updates.' },
  { name: 'Report an issue', image: reportShot, caption: 'Make your voice heard', copy: 'Describe the problem, add a photo, and show where help is needed.' },
  { name: 'My reports', image: reportsShot, caption: 'Follow every update', copy: 'Check report progress and see what the city team has done.' },
  { name: 'Profile & settings', image: profileShot, caption: 'Your NagarSeva space', copy: 'A familiar place for citizen details and app preferences.' },
];

const steps = [
  { number: '01', icon: 'camera', title: 'Tell us what needs fixing', text: 'Choose the issue, add a photo, and share where it is happening.' },
  { number: '02', icon: 'spark', title: 'Your report finds its way', text: 'NagarSeva helps organize the details so the right city team can review them.' },
  { number: '03', icon: 'clipboard', title: 'The city team takes a look', text: 'Officials review the issue, plan the next action, and share progress.' },
  { number: '04', icon: 'check', title: 'See what happens next', text: 'Follow the report and tell the team whether the problem has been fixed.' },
];

const agents = [
  { n: '01', title: 'Understand the issue', tag: 'Clearer reports', text: 'Helps make sense of the problem a resident has described.' },
  { n: '02', title: 'Guide it to the right team', tag: 'Helpful direction', text: 'Suggests which city team may be best placed to review the issue.' },
  { n: '03', title: 'Highlight what may need attention', tag: 'Useful context', text: 'Brings urgency, location, and similar reports into view for staff.' },
  { n: '04', title: 'Keep people informed', tag: 'Human-led decisions', text: 'AI offers support; city officials review reports and decide what action to take.' },
];

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <><path d="M4 12h15"/><path d="m13 5 7 7-7 7"/></>,
    camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></>,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
    clipboard: <><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6M9 15h6"/></>,
    check: <><path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="10"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6"/></>,
    bars: <><path d="M4 19V5M4 19h17M8 15l3-4 3 2 5-7"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.spark}</svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeScreen, setActiveScreen] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.14 });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handlePreviewPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    event.currentTarget.style.setProperty('--tilt-x', `${(x * 2.8).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(-y * 2.8).toFixed(2)}deg`);
  };

  const resetPreviewTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return <>
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={closeMenu}>
        <img src={logo} alt="" /><span>NagarSeva<small>Citizen services | Haryana</small></span>
      </a>
      <button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><Icon name={menuOpen ? 'check' : 'menu'} /></button>
      <nav className={menuOpen ? 'site-nav open' : 'site-nav'} aria-label="Main navigation">
        <a href="#citizen-app" onClick={closeMenu}>Features</a>
        <a href="#how-it-works" onClick={closeMenu}>How it works</a>
        <a href="#ai-workflow" onClick={closeMenu}>Smart report review</a>
        <a href="#authorities" onClick={closeMenu}>Admin</a>
        <a href="#project" onClick={closeMenu}>About</a>
        <a href="#faq" onClick={closeMenu}>FAQ</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-cta" href="https://nagarseva-admin.vercel.app/" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Admin portal <Icon name="arrow" size={15} /></a>
      </nav>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-grain" />
        <div className="hero-copy" data-reveal>
          <div className="eyebrow light"><i /> CIVIC SERVICES, MADE CLEARER</div>
          <h1>Make your city<br />better, <em>one report</em><br /><em>at a time.</em></h1>
          <p className="hero-lede">NagarSeva connects citizen reports, AI-assisted triage, and government action in one clear journey - from the first photo to a documented resolution.</p>
          <div className="hero-actions"><a className="button button-saffron" href="#citizen-app">Explore features <Icon name="arrow" size={17} /></a><a className="text-link light-link" href="#how-it-works">How it works <span>↓</span></a></div>
          <div className="hero-proof"><span><Icon name="camera" size={16} /> Share the issue</span><span><Icon name="spark" size={16} /> Smart report review</span><span><Icon name="check" size={16} /> Follow the response</span></div>
        </div>
        <div className="hero-visual" data-reveal>
          <div className="hero-floating-badge hero-floating-top"><span className="hero-badge-icon"><Icon name="spark" size={15} /></span><span><b>Smart report review</b><small>City teams stay in control</small></span></div>
          <div className="civic-preview" onPointerMove={handlePreviewPointerMove} onPointerLeave={resetPreviewTilt}>
            <div className="civic-preview-head"><div><span className="preview-kicker">NAGARSEVA | CITY TEAM PORTAL</span><h2>Report overview</h2></div><span className="preview-badge"><i /> PROJECT PREVIEW</span></div>
            <div className="preview-summary"><span>Your civic requests at a glance</span><b>Citizen + authority workflow</b></div>
            <div className="preview-stats"><div><span>REPORTED</span><b>01</b><small>New issue</small></div><div><span>PROCESSING</span><b>02</b><small>Under review</small></div><div><span>COMPLETED</span><b>01</b><small>Resolution shared</small></div></div>
            <div className="preview-queue-head"><b>Example report journey</b><span>ILLUSTRATIVE</span></div>
            <article className="preview-report"><span className="preview-report-icon"><Icon name="layers" size={19} /></span><div><b>Road damage near Sector 15</b><small>Photo | issue | location</small></div><span className="preview-status status-processing">Processing</span></article>
            <div className="preview-progress"><i className="done"/><i className="done"/><i className="current"/><i/><div /></div>
            <div className="preview-stages"><span>Reported</span><span>Viewed</span><span>Processing</span><span>Completed</span></div>
            <div className="preview-assistant"><span className="assistant-icon"><Icon name="spark" size={17} /></span><p><b>Helpful support for the city team.</b><small>AI helps organize reports. City staff decide what action to take.</small></p><Icon name="arrow" size={15} /></div>
            <div className="preview-disclaimer">Illustrative project preview | not live complaint data</div>
          </div>
          <div className="hero-floating-badge hero-floating-bottom"><span className="hero-badge-icon badge-check"><Icon name="check" size={15} /></span><span><b>One connected journey</b><small>Report | review | response</small></span><Icon className="badge-arrow" name="arrow" size={15} /></div>
        </div>
        <div className="hero-bottom"><span>BUILT FOR CIVIC ISSUES ACROSS HARYANA</span><span className="tricolor"><i /><i /><i /></span><span>REPORT | REVIEW | RESOLVE</span></div>
      </section>

      <section className="intro section-pad" data-reveal>
        <div className="intro-label"><span className="section-index">01</span><span>THE IDEA</span></div>
        <div className="intro-copy"><h2>Good public services start with a report that reaches the <span>right people.</span></h2><p>Road damage, blocked drains, broken streetlights and water issues are easier to address when the problem is described clearly, tied to a location, and visible through every stage of follow-up.</p></div>
        <div className="intro-aside"><div className="aside-line" /><p>NagarSeva connects the citizen’s report to the authority’s workflow—while keeping people informed along the way.</p><a href="#how-it-works" className="under-link">Follow the journey <Icon name="arrow" size={15} /></a></div>
      </section>

      <section className="journey section-pad" id="how-it-works">
        <div className="section-heading" data-reveal><div><div className="eyebrow"><span className="section-index">02</span> A CONNECTED CIVIC JOURNEY</div><h2>One issue.<br /><span>Four clear steps.</span></h2></div><p>From the moment a citizen reports a problem, each step adds useful context and a visible next action.</p></div>
        <div className="journey-grid">{steps.map((step, index) => <article className="journey-card" key={step.number} data-reveal style={{ '--delay': `${index * 90}ms` }}><div className="journey-top"><span className="step-number">{step.number}</span><div className="step-icon"><Icon name={step.icon} size={21} /></div></div><h3>{step.title}</h3><p>{step.text}</p><div className="journey-bottom"><span>{index === 0 ? 'CITIZEN APP' : index === 1 ? 'AI-ASSISTED' : index === 2 ? 'AUTHORITY PORTAL' : 'SHARED FOLLOW-UP'}</span>{index < steps.length - 1 && <span className="step-arrow">↗</span>}</div></article>)}</div>
      </section>

      <section className="app-section section-pad" id="citizen-app">
        <div className="app-copy" data-reveal>
          <div className="eyebrow"><span className="section-index">03</span> MADE FOR THE CITIZEN</div>
          <h2>A simple way to say:<br /><span>“This needs attention.”</span></h2>
          <p className="section-lede">A simple mobile experience helps residents report local problems without needing to know which team handles them.</p>
          <ul className="feature-list">
            <li><span className="list-check"><Icon name="check" size={14} /></span><span><b>Choose the problem</b><small>Roads, bridges, drainage, sanitation, water and more.</small></span></li>
            <li><span className="list-check"><Icon name="check" size={14} /></span><span><b>Add evidence and location</b><small>Add a photo and let the city know where the problem is.</small></span></li>
            <li><span className="list-check"><Icon name="check" size={14} /></span><span><b>Follow progress</b><small>Follow progress and tell the city team if the issue is fixed.</small></span></li>
          </ul>
          <div className="language-tags"><span>English</span><span>हिन्दी</span><span>Light & dark themes</span></div>
        </div>
        <div className="screen-showcase" data-reveal>
          <div className="showcase-stage"><div className="stage-glow" /><div className="stage-orbit" /><div className="showcase-phone"><div className="phone-camera" /><img key={activeScreen} src={screens[activeScreen].image} alt={`${screens[activeScreen].name} screen preview`} /></div><div className="showcase-caption"><span>APP PREVIEW · 0{activeScreen + 1}</span><b>{screens[activeScreen].caption}</b></div></div>
          <div className="showcase-controls"><div className="showcase-tabs" role="tablist" aria-label="App screen previews">{screens.map((screen, index) => <button key={screen.name} role="tab" aria-selected={activeScreen === index} className={activeScreen === index ? 'active' : ''} onClick={() => setActiveScreen(index)}>{screen.name}</button>)}</div><p>{screens[activeScreen].copy}</p></div>
        </div>
      </section>

      <section className="ai-section section-pad" id="ai-workflow">
        <div className="ai-heading" data-reveal><div><div className="eyebrow light"><span className="section-index">04</span> A LITTLE HELP FOR THE CITY TEAM</div><h2>Smarter support.<br /><span>People in charge.</span></h2></div><div className="ai-intro"><p>NagarSeva uses AI to help make incoming reports easier to understand and organize, so city teams can focus on reviewing and resolving them.</p><div className="human-note"><Icon name="shield" size={18} /><span><b>People make the decisions.</b><small>Officials remain responsible for reviewing reports and taking action.</small></span></div></div></div>
        <div className="agent-list">{agents.map((agent, index) => <article className="agent-row" key={agent.n} data-reveal style={{ '--delay': `${index * 65}ms` }}><span className="agent-number">{agent.n}</span><h3>{agent.title}</h3><p>{agent.text}</p><span className="agent-tag">{agent.tag}</span><span className="agent-plus"><Icon name="arrow" size={16} /></span></article>)}</div>
        <div className="priority-explainer" data-reveal><div className="priority-title"><span className="priority-icon"><Icon name="spark" size={20} /></span><div><span>HELPFUL SUPPORT, HUMAN DECISIONS</span><h3>Clearer information for better follow-up.</h3></div></div><p className="priority-footnote">AI suggestions help organize the work. The relevant city team reviews each report and decides what happens next.</p></div>
      </section>

      <section className="authority-section section-pad" id="authorities">
        <div className="authority-copy" data-reveal><div className="eyebrow"><span className="section-index">05</span> FOR CITY TEAMS</div><h2>A clearer view for the people who help.<br /><span>From report to response.</span></h2><p className="section-lede">The admin portal gives city teams a clear place to review reports, share progress, and tell residents when work is complete.</p><div className="status-flow"><span>Reported</span><i /><span>Viewed</span><i /><span>Processing</span><i /><span>Completed</span></div><p className="status-note">Citizens can follow progress while the city team reviews and resolves the issue.</p><a className="button admin-link" href="https://nagarseva-admin.vercel.app/" target="_blank" rel="noopener noreferrer">Open admin portal <Icon name="arrow" size={16} /></a></div>
        <div className="authority-board" data-reveal><div className="board-top"><div><span>CITY TEAM VIEW</span><b>Report details</b></div><span className="board-live"><i /> EXAMPLE PORTAL VIEW</span></div><div className="board-stats"><div><small>REPORT PROGRESS</small><b className="severity-high">In review</b><p>City team follow-up</p></div><div><small>ISSUE TYPE</small><b>Roads</b><p>Example report</p></div><div><small>CITIZEN UPDATE</small><b>On</b><p>Progress is visible</p></div></div><div className="board-issue"><div className="issue-avatar"><Icon name="pin" size={19} /></div><div><b>Road surface damage</b><small>Example report - Sector 15</small></div><span>VIEW</span></div><div className="board-track"><div className="track-head"><b>Report progress</b><small>2 of 4 stages</small></div><div className="track-line"><i /><i /><i /><i /></div><div className="track-labels"><span>Reported</span><span>Viewed</span><span>Processing</span><span>Completed</span></div></div><div className="board-footer"><Icon name="lock" size={15} /> Authorized city staff can review reports and share what happened</div></div>
      </section>

      <section className="trust-section section-pad" id="project">
        <div className="trust-heading" data-reveal><div><div className="eyebrow"><span className="section-index">06</span> ABOUT THE PROJECT</div><h2>A clearer path from<br /><span>citizen voice to city action.</span></h2></div><p>NagarSeva is a civic project for Haryana that brings residents and city teams into one connected service journey.</p></div>
        <div className="project-about" data-reveal><div className="project-about-copy"><span className="project-about-kicker">WHY NAGARSEVA</span><h3>Everyday issues deserve a clear way to be heard.</h3><p>When a streetlight stops working, a drain gets blocked, or a road needs repair, residents need a simple way to share what is happening. City teams need enough context to review the issue and a way to keep people informed.</p><p>NagarSeva brings those needs together: residents can report and follow an issue, while authorized staff can review reports, share progress, and record the outcome.</p></div><div className="project-about-quote"><span className="quote-mark">“</span><p>Make it easier to raise a concern, easier for the right team to review it, and easier for everyone to see what happens next.</p><span className="quote-caption">THE NAGARSEVA GOAL</span></div></div>
        <div className="project-audience-grid" data-reveal>{[
          {icon:'people',label:'FOR RESIDENTS',title:'A voice for your neighborhood',text:'Report a local problem, share where it is, and follow updates from the city team.'},
          {icon:'clipboard',label:'FOR CITY TEAMS',title:'A clearer way to respond',text:'Review incoming reports, update progress, and share resolution details with residents.'},
          {icon:'pin',label:'FOR ADMINISTRATORS',title:'A view of civic work',text:'Keep track of issues and responses across the areas covered by your role.'}
        ].map(item=><article className="project-audience-card" key={item.label}><span className="project-audience-icon"><Icon name={item.icon} size={20} /></span><span className="project-audience-label">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        <div className="project-principles" data-reveal><div><span>01</span><p><b>Simple to raise</b><small>Clear choices and a straightforward report flow.</small></p></div><div><span>02</span><p><b>Easy to follow</b><small>Updates help residents understand what is happening.</small></p></div><div><span>03</span><p><b>People lead the response</b><small>AI can help organize reports; city officials decide and act.</small></p></div></div>
        <div className="public-note" data-reveal><Icon name="spark" size={18} /><span><b>Built around everyday city needs.</b><small>NagarSeva is a project prototype; some examples on this site are for demonstration.</small></span></div>
      </section>

      <section className="build-section section-pad">
        <div className="build-heading" data-reveal><div><div className="eyebrow"><span className="section-index">07</span> WHY NAGARSEVA</div><h2>Small actions can<br /><span>make a visible difference.</span></h2></div><p>A broken streetlight, overflowing bin, or damaged road deserves a clear way to be heard and followed up.</p></div>
        <div className="build-columns"><article className="build-card build-done" data-reveal><div className="build-card-head"><span className="build-symbol"><Icon name="people" size={17} /></span><span>FOR RESIDENTS</span></div><ul><li>Report common civic problems in a few steps</li><li>Share a photo and location with your report</li><li>Keep track of what happens after you report</li><li>Give feedback when the city marks an issue resolved</li></ul></article><article className="build-card build-next" data-reveal><div className="build-card-head"><span className="build-symbol"><Icon name="clipboard" size={17} /></span><span>FOR CITY TEAMS</span></div><ul><li>Review reports together in one place</li><li>Review the issue and its location</li><li>Keep residents updated as work moves forward</li><li>Share the outcome and invite citizen feedback</li></ul></article></div>
      </section>

      <section className="faq-section section-pad" id="faq"><div className="faq-heading" data-reveal><div className="eyebrow"><span className="section-index">08</span> QUESTIONS, ANSWERED</div><h2>A clearer way<br /><span>to get help.</span></h2><p>What citizens and city teams can expect from NagarSeva.</p></div><div className="faq-list" data-reveal>{[
        ['What can I report?', 'Everyday civic problems such as damaged roads, blocked drains, waste collection issues, water problems, and broken streetlights.'],
        ['Can I follow my report?', 'Yes. The citizen app is designed to show report progress and share updates from the city team.'],
        ['What does AI do?', 'AI helps organize reports and highlight useful information for the team. City officials review the report and decide what to do.'],
        ['How does the admin portal help?', 'It gives authorized city staff a place to review reports, record progress, and share resolution details.'],
        ['Is every example on this site live?', 'No. NagarSeva is a project prototype, and some sample details are included to show how the experience works.'],
      ].map(([question, answer], index)=><div className={`faq-item ${activeFaq===index?'faq-active':''}`} key={question}><button aria-expanded={activeFaq===index} onClick={()=>setActiveFaq(activeFaq===index?-1:index)}><span>{question}</span><i>{activeFaq===index?'−':'+'}</i></button>{activeFaq===index&&<p>{answer}</p>}</div>)}</div></section>

      <section className="closing-cta"><div className="cta-glow" /><div className="closing-copy" data-reveal><div className="eyebrow light"><span className="section-index">NAGARSEVA</span> CIVIC SERVICE, CONNECTED</div><h2>Small reports.<br /><span>Better city responses.</span></h2><p>Explore how a citizen-first report can give a city team the context to take the next step.</p><a className="button button-saffron" href="#top">Back to the beginning <Icon name="arrow" size={17} /></a></div><div className="closing-mark" data-reveal><img src={logo} alt="NagarSeva emblem" /><div><b>Your city.</b><span>Your voice.</span></div></div></section>
    </main>

    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="wordmark footer-wordmark" href="#top"><img src={logo} alt="" /><span>NagarSeva<small>Municipal civic services</small></span></a>
          <p>A clear civic reporting journey for citizens and the teams that respond.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <a href="#how-it-works">How it works</a>
          <a href="#citizen-app">Citizen app</a>
          <a href="#ai-workflow">Smart report review</a>
          <a href="#authorities">Admin portal</a>
        </div>
        <div className="footer-column">
          <h2>Project</h2>
          <a href="#project">About NagarSeva</a>
          <a href="#faq">Common questions</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
      <div className="footer-bottom"><span>A civic technology project for Haryana · 2026</span><span>Citizen voice · Accountable response</span></div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
