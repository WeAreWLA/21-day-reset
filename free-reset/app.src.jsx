const { useState, useEffect } = React;

const Check = () => (<svg viewBox="0 0 24 24"><polyline points="4 12.5 10 18 20 6.5" /></svg>);
const Arrow = ({ className = 'arrow' }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" />
  </svg>
);
const Lock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);
const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" /><polyline points="3 7 12 13 21 7" />
  </svg>
);
const IcBook = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 4v13a3 3 0 0 0 3 3"/></svg>);
const IcLive = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>);
const IcPrep = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v6a4 4 0 0 0 4 4v8"/><path d="M10 3v6"/><path d="M18 3c0 4-2 6-3 6v12"/></svg>);
const IcChef = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 12a4 4 0 1 1 2-7.5A4 4 0 0 1 16 4.5 4 4 0 1 1 18 12v6H6z"/><path d="M6 18h12"/></svg>);
const IcWhatsApp = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.14 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.8 8.43-4.94 8.43-9.94Z"/></svg>);
const IcCheckBox = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><polyline points="8 12.5 11 15.5 16 9.5"/></svg>);

const isLaunchDay = () => {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(new Date()).reduce((a, p) => (a[p.type] = p.value, a), {});
    return parts.year === '2027' && parts.month === '01' && parts.day === '04';
  } catch (_) {
    const d = new Date();
    return d.getFullYear() === 2027 && d.getMonth() === 0 && d.getDate() === 4;
  }
};

const focusOptin = () => {
  setTimeout(() => { const el = document.querySelector('#optin input:not([type=hidden])'); if (el) el.focus({ preventScroll: true }); }, 600);
};

const isBonusLive = () => {
  // Cookbook bonus runs until the end of 23rd December (UK time)
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(new Date()).reduce((a, p) => (a[p.type] = p.value, a), {});
    return (parts.year + parts.month + parts.day) < '20261224';
  } catch (_) {
    return new Date() < new Date('2026-12-24T00:00:00Z');
  }
};

// Cookbook bonus ends at midnight going into 24th December (UK time, GMT in December)
const BONUS_DEADLINE = Date.parse('2026-12-24T00:00:00Z');

// Starts as null so the pre-rendered HTML and the first browser render match;
// the real time fills in straight after the page loads.
function useBonusTimeLeft() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now === null ? null : BONUS_DEADLINE - now;
}

function BonusCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = BONUS_DEADLINE - now;
  if (left <= 0) return null;
  const d = Math.floor(left / 86400000);
  const h = Math.floor(left / 3600000) % 24;
  const m = Math.floor(left / 60000) % 60;
  const sec = Math.floor(left / 1000) % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <div className="jh-countdown" role="timer" aria-live="off">
      <span className="jh-cd-label">Cookbook bonus ends in</span>
      <span className="jh-cd-units">
        <span className="jh-cd"><b>{d}</b>days</span>
        <span className="jh-cd"><b>{pad(h)}</b>hrs</span>
        <span className="jh-cd"><b>{pad(m)}</b>mins</span>
        <span className="jh-cd"><b>{pad(sec)}</b>secs</span>
      </span>
    </div>
  );
}

function TopBanner() {
  const left = useBonusTimeLeft();
  if (left !== null && left <= 0) {
    return (
      <div className="urgency-banner top-banner" role="note">
        <span><strong>{isLaunchDay() ? 'Starts today · Still time to join' : 'Starts Monday 4th January'}</strong></span>
      </div>
    );
  }
  const d = Math.floor(left / 86400000);
  const h = Math.floor(left / 3600000) % 24;
  const m = Math.floor(left / 60000) % 60;
  const sec = Math.floor(left / 1000) % 60;
  const pad = (n) => (left === null ? '--' : String(n).padStart(2, '0'));
  return (
    <div className="urgency-banner top-banner" role="timer" aria-live="off">
      <span><strong><span aria-hidden="true">🎁 </span>Free cookbook bonus ends in</strong></span>
      <span className="tb-clock">
        <span className="tb-unit"><b>{left === null ? '--' : d}</b>{d === 1 ? 'day' : 'days'}</span>
        <span className="tb-unit"><b>{pad(h)}</b>hrs</span>
        <span className="tb-unit"><b>{pad(m)}</b>mins</span>
        <span className="tb-unit"><b>{pad(sec)}</b>secs</span>
      </span>
    </div>
  );
}

function Hero() {
  const [vals, setVals] = useState({ first: '', email: '' });
  const [utm, setUtm] = useState({ utm_source: '', utm_medium: '', utm_campaign: '', utm_content: '' });
  const [errs, setErrs] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtm({
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
    });
  }, []);

  const onChange = (k) => (e) => {
    setVals(v => ({ ...v, [k]: e.target.value }));
    setErrs(er => ({ ...er, [k]: undefined }));
  };
  const onSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!vals.first.trim()) er.first = true;
    if (!/^\S+@\S+\.\S+$/.test(vals.email)) er.email = true;
    if (Object.keys(er).length) { setErrs(er); return; }
    setLoading(true);
    const fd = new FormData();
    fd.append('fields[name]', vals.first);
    fd.append('fields[email]', vals.email);
    if (utm.utm_source)   fd.append('fields[utm_source]',   utm.utm_source);
    if (utm.utm_medium)   fd.append('fields[utm_medium]',   utm.utm_medium);
    if (utm.utm_campaign) fd.append('fields[utm_campaign]', utm.utm_campaign);
    if (utm.utm_content)  fd.append('fields[utm_content]',  utm.utm_content);
    fd.append('ml-submit', '1');
    fd.append('anticsrf', 'true');
    fetch('https://assets.mailerlite.com/jsonp/1287540/forms/206225479758251278/subscribe', {
      method: 'POST', body: fd, mode: 'no-cors',
    }).finally(() => {
      if (window.fbq) window.fbq('track', 'Lead', { content_name: 'Free 5 Day Reset', content_category: 'optin' });
      if (window.gtag) window.gtag('event', 'generate_lead', { freebie: 'free_5_day_reset' });
      const qs = new URLSearchParams();
      if (utm.utm_source)   qs.set('utm_source',   utm.utm_source);
      if (utm.utm_medium)   qs.set('utm_medium',   utm.utm_medium);
      if (utm.utm_campaign) qs.set('utm_campaign', utm.utm_campaign);
      if (utm.utm_content)  qs.set('utm_content',  utm.utm_content);
      const tail = qs.toString();
      window.location.href = '/free-reset/ty/' + (tail ? '?' + tail : '');
    });
  };

  return (
    <section className="jhero" id="optin">
      <div className="jh-copy">
        <h1 className="jh-h1">The January 5 Day<br/><span>Fat Loss Reset</span></h1>
        <div className="jh-start">
          <span className="jh-start-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></svg></span>
          <span>{isLaunchDay() ? <><strong>The reset starts today.</strong> Still time to join.</> : <strong>Starts Monday 4th January</strong>}</span>
        </div>
        <ul className="jh-promises">
          <li><span className="jh-mark">✦</span><span><strong>Lose up to 5 pounds</strong> of festive weight in 5 days</span></li>
          <li><span className="jh-mark">✦</span><span><strong>Say goodbye</strong> to post-Christmas sugar cravings</span></li>
          <li><span className="jh-mark">✦</span><span><strong>Ditch the bloat</strong> and start 2027 feeling lighter</span></li>
        </ul>

        <div className="jh-card">
          <div className="jh-line">Normally <s>£47</s>, <em>FREE this round</em></div>
          <div className="jh-tick">5 day fat loss meal plan: breakfast, lunch and dinner sorted</div>
          {isBonusLive() && (
            <>
              <div className="jh-tick" data-bonus><span className="jh-bonus">Bonus</span> Join before Christmas Eve for a FREE Weight Loss Cookbook</div>
            </>
          )}

          <form onSubmit={onSubmit} noValidate className="jh-form">
            <input type="hidden" name="fields[utm_source]"   value={utm.utm_source}   readOnly />
            <input type="hidden" name="fields[utm_medium]"   value={utm.utm_medium}   readOnly />
            <input type="hidden" name="fields[utm_campaign]" value={utm.utm_campaign} readOnly />
            <input type="hidden" name="fields[utm_content]"  value={utm.utm_content}  readOnly />
            <div className="field">
              <label>First Name</label>
              <input className={errs.first ? 'err' : ''} placeholder="Your first name" value={vals.first} onChange={onChange('first')} />
            </div>
            <div className="field">
              <label>Email Address</label>
              <input type="email" className={errs.email ? 'err' : ''} placeholder="you@example.com" value={vals.email} onChange={onChange('email')} />
            </div>
            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? 'Reserving…' : <>Reserve My FREE Place <Arrow /></>}
            </button>
          </form>
          <p className="jh-reassure"><span aria-hidden="true">🔒</span> Free. No card needed. Unsubscribe anytime.</p>
          <div className="jh-proof">
            <span className="jh-proof-stars" aria-label="5 stars">★★★★★</span>
            <span className="jh-proof-quote">"I've lost 7lbs. I am sooo thrilled."</span>
            <span className="jh-proof-name">Betty, past resetter</span>
          </div>
        </div>

      </div>

      <div className="jh-image-wrap">
        <div className="jh-image">
          <img src="/assets/web/anna-before-after-hero.webp" alt="Anna Wallace, founder of The Weight Loss Academy, before and after" fetchpriority="high" decoding="async" />
          <span className="ba-label before">Before</span>
          <span className="ba-label after">After</span>
        </div>
        <div className="jh-cred">
          <div className="jh-cred-lab">Led by</div>
          <div className="jh-cred-name">Anna Wallace</div>
          <div className="jh-cred-sub">BSc Food &amp; Nutrition<br/>Registered Associate Nutritionist</div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <div className="trust">
      <div className="trust-inner">
        <div className="trust-item"><div className="num">50,000+</div><div className="lab">WOMEN SUPPORTED</div></div>
        <div className="trust-item"><div className="num">10 yrs</div><div className="lab">CLINICAL PRACTICE</div></div>
        <div className="trust-item"><div className="num">4.9 ★</div><div className="lab">MEMBER RATING</div></div>
      </div>
    </div>
  );
}

function Results() {
  const tiles = [
    { name: 'Vicky, 56',  img: '/assets/web/vicky-before-after.webp' },
    { name: 'Laura, 52',  img: '/assets/web/jill-before-after.webp' },
    { name: 'Ruth, 54',   img: '/assets/web/ruth-before-after.webp' },
    { name: 'Barbara, 58', img: '/assets/web/barbara-before-after.webp' },
    { name: 'Member, 5',  img: '/assets/web/member-05-before-after.webp' },
    { name: 'Member, 6',  img: '/assets/web/member-06-before-after.webp' },
    { name: 'Member, 7',  img: '/assets/web/member-07-before-after.webp' },
    { name: 'Member, 8',  img: '/assets/web/member-08-before-after.webp' },
    { name: 'Member, 9',  img: '/assets/web/member-09-before-after.webp' },
    { name: 'Member, 10', img: '/assets/web/member-10-before-after.webp' },
    { name: 'Member, 11', img: '/assets/web/member-11-before-after.webp' },
    { name: 'Member, 12', img: '/assets/web/member-12-before-after.webp' },
  ];

  const trackRef = React.useRef(null);
  const [page, setPage] = React.useState(0);
  const [pageCount, setPageCount] = React.useState(1);

  const recompute = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const tile = track.querySelector('.results-tile');
    if (!tile) return;
    const tileWidth = tile.offsetWidth + 16;
    const visible = Math.max(1, Math.round(track.clientWidth / tileWidth));
    const columns = Math.ceil(tiles.length / 2);
    const count = Math.max(1, columns - visible + 1);
    setPageCount(count);
    setPage(Math.min(Math.round(track.scrollLeft / tileWidth), count - 1));
  }, [tiles.length]);

  React.useEffect(() => {
    recompute();
    const track = trackRef.current;
    if (!track) return;
    let frame;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const tile = track.querySelector('.results-tile');
        if (!tile) return;
        const tileWidth = tile.offsetWidth + 16;
        setPage(Math.round(track.scrollLeft / tileWidth));
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', recompute);
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', recompute);
      cancelAnimationFrame(frame);
    };
  }, [recompute]);

  const goTo = (idx) => {
    const track = trackRef.current;
    if (!track) return;
    const tile = track.querySelector('.results-tile');
    if (!tile) return;
    track.scrollTo({ left: idx * (tile.offsetWidth + 16), behavior: 'smooth' });
  };
  const scrollBy = (dir) => goTo(Math.min(Math.max(page + dir, 0), pageCount - 1));

  return (
    <section className="results" id="why-wla">
      <div className="section-head">
        <span className="eyebrow">Real results from real WLA women</span>
        <h2 className="serif">See why so many women <em>live by the WLA.</em></h2>
      </div>
      <div className="results-carousel">
        <button className="results-nav prev" onClick={() => scrollBy(-1)} disabled={page === 0} aria-label="Previous results">‹</button>
        <div className="results-track" ref={trackRef}>
          {tiles.map((t, i) => (
            <div className="results-tile" key={i}>
              <img src={t.img} alt={`Before and after of ${t.name}`} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
        <button className="results-nav next" onClick={() => scrollBy(1)} disabled={page >= pageCount - 1} aria-label="Next results">›</button>
        <div className="results-dots" role="tablist">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button key={i} className={'results-dot' + (i === page ? ' active' : '')} onClick={() => goTo(i)} aria-label={'Go to page ' + (i + 1)} />
          ))}
        </div>
      </div>
      <p className="results-disclaimer">*Results vary depending on the individual. There is no guarantee of specific results.</p>
      <MidCTA light />
    </section>
  );
}

function Inside() {
  const items = [
    { ic: <IcBook />,     t: '5 Day Reset Protocol Guide',        d: 'Your exact eating rhythm, macro balance and meal structure for the 5 days. Designed to cut sugar cravings within 72 hours and put real fat loss on the scale by Day 5.' },
    { ic: <IcLive />,     t: 'Live Daily Coaching',                d: 'Show up each day for a short live session with me. Q&A, mindset, the day\'s focus, and how to handle the inevitable wobble.' },
    { ic: <IcChef />,     t: 'The WLA Weight Loss Cookbook',  d: 'Simple batch-cooked meals designed to save time, reduce temptation, and make weight loss easier to stick to.', bonus: true },
    { ic: <IcWhatsApp />, t: 'Private Facebook Group',             d: 'Real-time support, the other women in your cohort, and a place to ask the questions you\'ve been Googling at 11pm.' },
    { ic: <IcCheckBox />, t: 'Daily Check-Ins',                    d: 'Daily accountability to keep you focused, consistent, and following through. Five days of support, momentum, and staying on track with your goals.' },
  ];
  return (
    <section className="inside" id="whats-inside">
      <div className="section-head">
        <span className="eyebrow">What you get when you register</span>
        <h2 className="serif">See <em>your first few pounds</em> gone in 5 days.</h2>
        <p>Real coaching, a proven food plan and the structure to break the sugar cycle, shift the scale and walk into the following Monday already winning.</p>
      </div>
      <div className="inside-grid">
        {items.map((it, i) => (
          <div className="feat" key={i}>
            {it.bonus && isBonusLive() && <span className="bonus-pill" data-bonus>Bonus · Join before 24th Dec</span>}
            <div className="ic">{it.ic}</div>
            <h3>{it.t}</h3>
            <p>{it.d}</p>
          </div>
        ))}
      </div>
      <MidCTA />
    </section>
  );
}

function Founder() {
  return (
    <section className="founder" id="founder">
      <div className="founder-inner">
        <div className="portrait">
          <img src="/assets/web/anna-portrait.webp" alt="Anna Wallace" />
          <div className="signature-tag"><span className="name">Anna Wallace</span>BSc Food &amp; Nutrition<br />Registered Associate Nutritionist</div>
        </div>
        <div>
          <h2 className="serif"><span className="founder-intro">Hi, I'm Anna</span>I've been stuck in the <em>dieting cycle</em> too.</h2>
          <div className="body">
            <p>I'm Anna Wallace, founder of The Weight Loss Academy, where we're transforming how women lose weight, boost energy and regain confidence, without low-calorie diets or restrictive plans.</p>
            <p>My personal journey into health coaching started much like many of the women I now work with. I used to be trapped in a relentless dieting cycle, starting new diets every Monday, taking laxatives to lose weight, stepping on the scale every day, and struggling with emotional eating. My weight was constantly fluctuating and I felt like I had no control.</p>
            <p>I went on to study Food and Nutrition at Ulster University in Northern Ireland. Over the years I transformed my relationship with food, lost weight, and have maintained it, even after pregnancy.</p>
            <p>As a Registered Associate Nutritionist, I've combined my expertise with my personal experience to help over <strong>50,000 women</strong> worldwide break free from restrictive dieting and get amazing results.</p>
            <p>This round of the 5 Day Reset is free, and I'd love you to join me.</p>
          </div>
          <div className="signature">Anna x</div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { i: 'B', n: 'Betty Wright',     loss: 'Lost 7 lbs · ½" hips, ½" waist, 1" bust',
      q: 'I jumped on the scales this morning — I\'ve lost 7lbs. I am sooo thrilled. I\'ve lost ½ inch from my hips, ½ inch from my waist and 1 inch from my boobs! I\'ve got into winter clothes that were very snug last year and up a notch on my jeans belt. On top of that I am getting more sleep and good quality sleep — who knew I could be a morning person! I\'ve got more energy and I feel like I have a new lease of life. Absolutely amazing.' },
    { i: 'S', n: 'Sharon Nesbitt',   loss: 'Lost 7 lbs',
      q: 'I can\'t believe it — I have lost 7lb. I am so amazed considering how my first day went.' },
    { i: 'H', n: 'Holly Heather',    loss: 'Lost 5 lbs · Sweet cravings handled',
      q: 'I\'ve always been the chubby one. My sisters used to make me be Pumbaa if we played Lion King together. WLA has given me the motivation to lose weight for good without being on a "diet" for the rest of my life. I am learning more about food and my children are learning from me and making healthy choices. 5lbs down this week — and I learnt I can satisfy my sweet cravings with something healthy and not full of sugar.' },
    { i: 'D', n: 'Denise Hamilton',  loss: 'Lost 4 lbs · Beat the wine-o\'clock demons',
      q: '4lbs off in total. I\'ve waited and dreamed of this start for months after failing in the usual slimming groups. Last night I had to fight the demons — it was cold, the fire was lit, and that\'s when I normally have a glass of wine. But I made a hot water with lemon and woke up feeling quite smug about my choices.' },
    { i: 'M', n: 'Mary Moane',       loss: 'Lost 2.5 lbs · 4.5 inches off',
      q: 'I\'m 2.5lbs less, but from my waist I have lost 2 inches, from my hips 1 inch and my thighs 1.5 inches. I call that a massive win over 5 days. You have really smashed it with this reset.' },
    { i: 'J', n: 'Jo Allen',         loss: 'Lost 2 lbs · No Diet Coke, less cravings',
      q: 'I\'ve lost 2lb which I\'m soooooo happy with. Normally I struggle to lose half a pound a week when I try really hard. My big win — I\'ve had no Diet Coke. Normally I have at least one a day. Less cravings, much more control, and I\'m feeling so much better in myself.' },
    { i: 'L', n: 'Lorraine Carroll', loss: 'Dress taken in 4 inches',
      q: 'I\'m so happy I could cry. I\'m off to a masquerade ball next weekend and I needed to get my new dress taken up a few inches — but I\'ve also had to get my dress taken in 4 inches! I haven\'t a clue what I weigh because I\'m not going to be defined by numbers on a scale — but I FEEL AMAZING right now.' },
    { i: 'J', n: 'Joanna Harvey',    loss: 'Walked straight past the sweets',
      q: 'For the very, and I mean very first time in my whole life I walked past the sweets, cakes and bread sections in the supermarket. That\'s the best achievement for me as I always had to buy those just "in case". I have tried everything on this planet before and nothing worked — this works.' },
    { i: 'F', n: 'Fiona Embleton',   loss: 'Healthier family habits, no shame',
      q: 'I\'m inspired about taking accountability but without the shame of not managing to follow strict diets. The WLA plan doesn\'t just work for me, it works for my family too — and I love sharing a healthier way of life with my wee boys.' },
    { i: 'K', n: 'Kathy Roberts',    loss: 'Better sleep · Confidence boost',
      q: 'It has done me the power of good. Sleep patterns improved, my colleagues have mentioned I seem more relaxed. I wore a skirt and top to a function yesterday that hadn\'t fitted in months — felt and looked good. Massive confidence boost. I will be watching from the sidelines — the best thing I did was joining the WLA Academy 4 years ago!' },
  ];

  const trackRef = React.useRef(null);
  const [page, setPage] = React.useState(0);
  const [pageCount, setPageCount] = React.useState(1);

  const recompute = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.t-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 24;
    const visible = Math.max(1, Math.round(track.clientWidth / cardWidth));
    const count = Math.max(1, items.length - visible + 1);
    setPageCount(count);
    setPage(Math.min(Math.round(track.scrollLeft / cardWidth), count - 1));
  }, [items.length]);

  React.useEffect(() => {
    recompute();
    const track = trackRef.current;
    if (!track) return;
    let frame;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = track.querySelector('.t-card');
        if (!card) return;
        const cardWidth = card.offsetWidth + 24;
        setPage(Math.round(track.scrollLeft / cardWidth));
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', recompute);
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', recompute);
      cancelAnimationFrame(frame);
    };
  }, [recompute]);

  const goTo = (idx) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.t-card');
    if (!card) return;
    track.scrollTo({ left: idx * (card.offsetWidth + 24), behavior: 'smooth' });
  };
  const scrollBy = (dir) => goTo(Math.min(Math.max(page + dir, 0), pageCount - 1));

  return (
    <section className="testimonials" id="results">
      <div className="section-head">
        <h2 className="serif">Real women, <em>real results.</em></h2>
        <p>Straight from past rounds of the reset.</p>
      </div>
      <div className="t-carousel">
        <button className="t-nav prev" onClick={() => scrollBy(-1)} disabled={page === 0} aria-label="Previous testimonials">‹</button>
        <div className="t-track" ref={trackRef}>
          {items.map((it, i) => (
            <div className="t-card" key={i}>
              <div className="t-head">
                <div className="t-stars">★★★★★</div>
                <div className="t-result">{it.loss}</div>
              </div>
              <p className="t-quote">"{it.q}"</p>
              <div className="t-meta">
                <div className="t-avatar">{it.i}</div>
                <div className="t-name">{it.n}</div>
              </div>
            </div>
          ))}
        </div>
        <button className="t-nav next" onClick={() => scrollBy(1)} disabled={page >= pageCount - 1} aria-label="Next testimonials">›</button>
        <div className="t-dots" role="tablist">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button key={i} className={'t-dot' + (i === page ? ' active' : '')} onClick={() => goTo(i)} aria-label={'Go to page ' + (i + 1)} />
          ))}
        </div>
      </div>
      <MidCTA />
    </section>
  );
}

function FAQ() {
  const qs = [
    { q: 'When does it start, and how much time do I need?', a: 'The reset runs Monday 4th to Friday 8th January. Live sessions are around 20–30 minutes a day, and they\'re recorded so you can catch up if you miss one.' },
    { q: 'Is this actually free? What\'s the catch?',         a: 'Yes, completely free this round (it\'s normally £47). No catch. At the end of the 5 days I\'ll show you what we offer next if you\'d like to keep going, but you\'re not obligated to take it, and the reset stands on its own.' },
    { q: 'I\'m on HRT / perimenopausal / post-menopause. Is this suitable?', a: 'Yes. The whole reset is designed around midlife hormones and the way your body responds in your 40s, 50s and beyond. Speak to your GP if you have a specific medical condition, but the food plan is real food in proper portions, nothing extreme.' },
    { q: 'I\'m busy / I have to feed a family. Will this work?', a: 'Yes, the recipes are family-friendly, the batch-cook cookbook makes evenings easier. Plus we have no-cook options. The Facebook group is full of women navigating the same.' },
    { q: 'Do I need to count calories or cut out carbs?',     a: 'No to both. You\'ll eat real meals built around protein, vegetables, healthy fats and the right carbs at the right time. No calorie counting, no banned food lists.' },
    { q: 'What if I can\'t make a live session?',             a: 'Every live is recorded and posted in the group within a couple of hours. You can do the whole reset asynchronously if you need to.' },
  ];
  return (
    <section className="faq" id="faq">
      <div className="faq-inner">
        <div className="section-head">
          <span className="eyebrow">Questions, answered</span>
          <h2 className="serif">Everything you need to know.</h2>
        </div>
        <div className="faq-list">
          {qs.map((it, i) => (
            <details className="faq-item" key={i}>
              <summary>{it.q}</summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCTA() {
  return (
    <section className="bottom-cta">
      <div className="bottom-cta-inner">
        <span className="doors-pill">Doors close Sun 3rd January · Limited spaces</span>
        <h2 className="serif">Come and reset with us, <em>4th–8th January.</em></h2>
        <p>Free this round. Real coaching. A proper structure to break the sugar cycle and feel like yourself again in 5 days.</p>
        <a href="#optin" className="submit-btn" style={{textDecoration: 'none'}}>Reserve My FREE Place <Arrow /></a>
      </div>
    </section>
  );
}

function MidCTA({ light }) {
  return (
    <div className={'mid-cta' + (light ? ' light' : '')}>
      <a href="#optin" className="submit-btn" onClick={focusOptin}>Reserve My FREE Place <Arrow /></a>
      <span className="mid-cta-note">Free · Starts Monday 4th January</span>
    </div>
  );
}

function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('optin');
      const end = document.querySelector('.bottom-cta');
      const pastHero = hero && hero.getBoundingClientRect().bottom < 0;
      const atEnd = end && end.getBoundingClientRect().top < window.innerHeight;
      const on = Boolean(pastHero && !atEnd);
      setShow(on);
      document.body.classList.toggle('sticky-on', on);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={'sticky-cta' + (show ? ' show' : '')} aria-hidden={!show}>
      <a href="#optin" className="submit-btn" onClick={focusOptin} tabIndex={show ? 0 : -1}>Reserve My FREE Place <Arrow /></a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot-inner">
        <div>© 2026 The Weight Loss Academy. All rights reserved.</div>
        <div style={{display: 'flex', gap: 24}}>
          <a href="https://www.wearewla.com/privacy-policy" target="_blank" rel="noopener">Privacy</a><a href="https://www.wearewla.com/terms-of-service" target="_blank" rel="noopener">Terms</a><a href="mailto:support@theweightloss-academy.com">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (<><TopBanner /><Hero /><Trust /><Results /><Testimonials /><Inside /><Founder /><FAQ /><BottomCTA /><Footer /><StickyCTA /></>);
}

ReactDOM.hydrateRoot(document.getElementById('root'), <App />);
