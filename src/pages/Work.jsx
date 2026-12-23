// Work page — route: /work
// Converted from the design's ProjectModal artboard.
//  - The logic (state, animations, handlers) is the `Component` class below.
//  - The markup is in render(), at the bottom. Values written as {v.something}
//    come from renderVals().
//  - The page's CSS lives in ./Work.css
import React from 'react';
import { DCLogic, css, ext } from '../lib/dc.js';
import pageCss from './Work.css?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { filter: 'all', sel: -1 };
    this.muteRef = (el) => { if (el) { el.muted = true; el.defaultMuted = true; const p = el.play(); if (p && p.catch) p.catch(() => {}); } };
    this.playerRef = (el) => { this.player = el; this.startPlayer(); };
    this.P = [
      { id: 'colab', cat: 'motion', badge: '● Motion', title: 'COLAB A.I', client: 'Colab Platforms', year: '2026', length: '00:50',
        type: 'SaaS website animation', format: '16:9 · 1080p · 60 fps · 50 s', tags: ['SaaS Website animation', 'UI motion'],
        src: '/media/colab-ai.mp4', preview: '/media/colab-ai-preview.mp4', poster: '/media/colab-ai-poster.jpg',
        overview: 'An animated product walkthrough for Colab’s AI platform — it opens on a simple question, “Which AI do I ask?”, and answers it by showing how one prompt can go to many models at once.',
        beats: ['The hook: “Which AI do I ask?”', 'The model picker, with a single prompt sent to up to four models', '“One prompt. Four answers.” — responses side by side', 'Product modes: Video Studio and Website Designer'] },
      { id: 'avatar', cat: 'promo', badge: '● Promo', title: 'AVATAR A.I', client: 'Avatar Learning', year: '2026', length: '01:50',
        type: 'Website promo', format: '16:9 · 1080p · 60 fps · 1 min 50 s', tags: ['Website Promo', 'EdTech edit'],
        src: '/media/avatar-ai.mp4', preview: '/media/avatar-ai-preview.mp4', poster: '/media/avatar-ai-poster.jpg',
        overview: 'A website promo for Avatar Learning’s AI courses — it travels through the live course catalogue and then spotlights each programme, course by course.',
        beats: ['The “Our Courses” catalogue, shown on the live site', 'Course spotlights: AI Fundamentals & ChatGPT Mastery, AI Mastery for Social Media Executives', 'Key facts on screen: weeks, sessions, ratings, certificate', 'What you’ll learn and the tools covered in each course'] },
      { id: 'reel', cat: 'showreel', badge: '● Showreel', title: 'The Creative Showreel', client: 'Vishal', year: '2026', length: '00:50',
        type: 'Personal showreel', format: '16:9 · 1080p · 60 fps · 50 s', tags: ['Motion design', 'Kinetic type', 'Edit'],
        src: '/media/showreel.mp4', preview: '/media/reel-preview.mp4', poster: '/media/reel-poster.jpg',
        overview: 'Fifty seconds on how I work with motion — easing, timing, rhythm and precision — and the kinds of films I make, from corporate films and exhibition videos to UGC and wedding films.',
        beats: ['“Motion” — kinetic type opener', 'The art of motion: easing, timing, rhythm, precision', 'What I make: corporate films, exhibition videos, wedding films, UGC', 'Services ring: storytelling, video editing, motion design, AI content'] },
      { id: 'corp', cat: 'corporate', badge: '● Corporate film', title: 'Corporate Tech Showcase', client: 'SocialBuzz Technologies', year: '', length: '02:30',
        type: 'Corporate tech showcase', format: '16:9 · 2 min 30 s', tags: ['Tech activation', 'Shoot', 'Edit'],
        src: '/media/corp-tech.mp4', preview: '/media/corp-tech-preview.mp4', poster: '/media/corp-tech-poster.jpg',
        overview: 'A showcase film for SocialBuzz Technologies, built around their line \u201cExperience Matters\u201d \u2014 VR and interactive technology activations, filmed on the ground with real visitors trying them.',
        beats: ['\u201cExperience Matters\u201d \u2014 the brand opener', 'VR headset demos at the stall', 'Interactive screen games and immersive displays', 'Crowds, guests and press around the activations'] }
    ];
  }
  startPlayer() {
    const el = this.player;
    if (!el) return;
    el.muted = false; el.currentTime = 0;
    const p = el.play(); if (p && p.catch) p.catch(() => {});
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.sel !== this.state.sel && this.state.sel >= 0) {
      this.startPlayer();
      try { (document.scrollingElement || document.documentElement).scrollTop = 0; } catch (e) {}
    }
  }
  pill(on) {
    return 'cursor:pointer;min-height:44px;padding:10px 18px;border-radius:999px;font-size:14px;font-family:inherit;transition:background .3s ease,color .3s ease;' +
      (on ? 'background:#F5F5F7;color:#0A0A0A;border:1px solid #F5F5F7;font-weight:600' : 'background:transparent;color:#F5F5F7;border:1px solid rgba(245,245,247,.16)');
  }
  renderVals() {
    const s = this.state, P = this.P, n = P.length;
    const cats = [['all', 'All'], ['motion', 'Motion'], ['promo', 'Promo'], ['showreel', 'Showreel'], ['corporate', 'Corporate']];
    const filters = cats.map(([id, label]) => ({ label, pressed: s.filter === id ? 'true' : 'false', style: this.pill(s.filter === id), pick: () => this.setState({ filter: id }) }));
    const visible = P.map((p, i) => ({ p, i })).filter(({ p }) => s.filter === 'all' || p.cat === s.filter).map(({ p, i }) => ({
      ...p, sub: p.year ? p.client + ' · ' + p.year : p.client, hasVideo: !!p.preview, noVideo: !p.preview,
      cta: p.preview ? '▶ Watch with sound' : 'Coming soon',
      aria: 'Open ' + p.title,
      open: () => this.setState({ sel: i })
    }));
    const sel = s.sel;
    const c = sel >= 0 ? P[sel] : P[0];
    const cur = {
      ...c, kicker: c.year ? c.badge + ' · ' + c.year : c.badge, yearShow: c.year ? '' : 'display:none', hasVideo: !!c.src, noVideo: !c.src,
      role: '[Your role — e.g. motion design & edit]', tools: '[e.g. After Effects, Premiere Pro]',
      pos: String((sel >= 0 ? sel : 0) + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0'),
      beats: c.beats.map((text, i) => ({ text, n: '0' + (i + 1) }))
    };
    const prev = ((sel >= 0 ? sel : 0) - 1 + n) % n, next = ((sel >= 0 ? sel : 0) + 1) % n;
    return {
      filters, visible, count: n, empty: visible.length === 0,
      waHref: 'https://wa.me/918097963016?text=' + encodeURIComponent('Hi Vishal, I loved ' + c.title + '. I need something similar \u2014 can we talk?'),
      isGrid: sel < 0, isDetail: sel >= 0, cur,
      muteRef: this.muteRef, playerRef: this.playerRef,
      prevTitle: P[prev].title, nextTitle: P[next].title,
      goPrev: () => this.setState({ sel: prev }),
      goNext: () => this.setState({ sel: next }),
      backToGrid: () => this.setState({ sel: -1 })
    };
  }
}

export default class Work extends Component {
  static defaultProps = {};
  static title = "Vishal — All work";

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{pageCss}</style>
      <div style={css("width:100%;min-height:960px;background:#0A0A0A;color:#F5F5F7;font-family:'Rethink Sans',system-ui,sans-serif;font-size:17px;line-height:1.5")}>
        {" "}
        <header style={css("padding:16px 16px 0")}>
          <nav aria-label="Main" style={css("max-width:1180px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:10px 10px 10px 22px;border-radius:999px;background:rgba(14,14,14,.72);backdrop-filter:blur(16px);border:1px solid rgba(245,245,247,.1)")}>
            <a href="/" style={css("font-weight:800;font-size:20px;letter-spacing:-.05em;text-decoration:none")}>
              VISHAL
              <span className="dim">.</span>
            </a>
            {" "}
            <div style={css("display:flex;gap:10px;flex-wrap:wrap")}>
              <a className="pill pill-d" href="/" style={css("min-height:40px;padding:0 18px;font-size:14px")}>← Home</a>
              {" "}
              <a className="pill pill-w" href="/#contact" style={css("min-height:40px;padding:0 18px;font-size:14px")}>Let's Collaborate</a>
            </div>
          </nav>
        </header>
        {" "}
        {" "}
        {v.isGrid ? (
          <>
            <main style={css("max-width:1180px;margin:0 auto;padding:96px 24px 120px")}>
              <div className="rise" style={css("display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap")}>
                <div>
                  <p className="tag" style={css("margin:0 0 16px")}>● All work · {v.count} projects</p>
                  {" "}
                  <h1 style={css("margin:0;font-weight:700;font-size:clamp(56px,8vw,128px);line-height:.92;letter-spacing:-.055em")}>
                    All work.
                    <br />
                    <span className="dim">Every frame on purpose.</span>
                  </h1>
                </div>
                {" "}
                <p style={css("margin:0;max-width:360px;color:rgba(245,245,247,.72)")}>
                  Motion, promos and showreels — click any project to watch it with sound.
                </p>
              </div>
              {" "}
              <div role="group" aria-label="Filter projects" className="rise2" style={css("display:flex;gap:8px;flex-wrap:wrap;margin:56px 0 32px")}>
                {(v.filters || []).map((f, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" onClick={f.pick} aria-pressed={f.pressed} style={css(f.style)}>{f.label}</button>
                  </React.Fragment>
                ))}
              </div>
              {" "}
              <ul className="rise3" style={css("list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,480px),1fr));gap:20px")}>
                {(v.visible || []).map((p, $index) => (
                  <React.Fragment key={$index}>
                    <li>
                      <button type="button" className="card glass-card" onClick={p.open} aria-label={p.aria}>
                        <div style={css("overflow:hidden;border-radius:18px")}>
                          <div className="ph" style={css("aspect-ratio:16/9;border-radius:18px")}>
                            {p.hasVideo ? (
                              <>
                                <video ref={v.muteRef} src={p.preview} poster={p.poster} autoPlay="autoplay" muted="muted" loop="loop" playsInline="playsinline" preload="metadata" aria-hidden="true" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block")} />
                              </>
                            ) : null}
                            {" "}
                            {p.noVideo ? (
                              <>
                                <span className="mono" style={css("position:absolute;left:20px;bottom:18px")}>[ Add project video ]</span>
                              </>
                            ) : null}
                            {" "}
                            <span className="eyebrow" style={css("position:absolute;top:14px;right:14px;background:rgba(10,10,10,.65);backdrop-filter:blur(8px)")}>{p.badge}</span>
                            {" "}
                            <span className="eyebrow" style={css("position:absolute;left:14px;bottom:14px;background:rgba(10,10,10,.65);backdrop-filter:blur(8px)")}>{p.cta}</span>
                          </div>
                        </div>
                        {" "}
                        <div style={css("display:flex;justify-content:space-between;align-items:flex-end;gap:16px;padding:18px 10px 8px")}>
                          <div>
                            <p style={css("margin:0;font-weight:600;font-size:24px;letter-spacing:-.025em")}>{p.title}</p>
                            {" "}
                            <p style={css("margin:2px 0 0;font-size:14px;color:rgba(245,245,247,.62)")}>{p.sub}</p>
                          </div>
                          {" "}
                          <span className="mono">{p.length}</span>
                        </div>
                      </button>
                    </li>
                  </React.Fragment>
                ))}
              </ul>
              {" "}
              {v.empty ? (
                <>
                  <p style={css("margin:40px 0 0;color:rgba(245,245,247,.62)")}>No projects in this category yet — more coming soon.</p>
                </>
              ) : null}
            </main>
          </>
        ) : null}
        {" "}
        {" "}
        {v.isDetail ? (
          <>
            <main style={css("max-width:1180px;margin:0 auto;padding:56px 24px 120px")}>
              <div className="rise" style={css("display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:28px")}>
                <button type="button" className="pill pill-d" onClick={v.backToGrid}>← All work</button>
                {" "}
                <span className="mono">{v.cur.pos}</span>
              </div>
              {" "}
              <p className="tag rise" style={css("margin:0 0 14px")}>{v.cur.kicker}</p>
              {" "}
              <h1 className="rise" style={css("margin:0 0 36px;font-weight:700;font-size:clamp(52px,7vw,112px);line-height:.92;letter-spacing:-.055em")}>{v.cur.title}</h1>
              {" "}
              <div className="glass-card rise2" style={css("padding:10px;border-radius:30px")}>
                {v.cur.hasVideo ? (
                  <>
                    <video ref={v.playerRef} src={v.cur.src} poster={v.cur.poster} controls="controls" loop="loop" playsInline="playsinline" preload="auto" aria-label={v.cur.title} style={css("display:block;width:100%;aspect-ratio:16/9;border-radius:22px;background:#000")} />
                  </>
                ) : null}
                {" "}
                {v.cur.noVideo ? (
                  <>
                    <div className="ph" style={css("aspect-ratio:16/9;border-radius:22px;display:flex;align-items:center;justify-content:center")}><span className="mono">[ Add the project video ]</span></div>
                  </>
                ) : null}
              </div>
              {" "}
              <div className="rise3" style={css("display:flex;gap:clamp(32px,6vw,96px);flex-wrap:wrap;margin-top:56px")}>
                <dl style={css("flex:1 1 300px;margin:0;display:grid;grid-template-columns:110px 1fr;gap:16px 20px;align-content:start;border-top:1px solid rgba(245,245,247,.1);padding-top:22px")}>
                  <dt className="tag">Client</dt>
                  <dd style={css("margin:0")}>{v.cur.client}</dd>
                  {" "}
                  <dt className="tag" style={css(v.cur.yearShow)}>Year</dt>
                  <dd style={css(`margin:0;${v.cur.yearShow}`)}>{v.cur.year}</dd>
                  {" "}
                  <dt className="tag">Type</dt>
                  <dd style={css("margin:0")}>{v.cur.type}</dd>
                  {" "}
                  <dt className="tag">Format</dt>
                  <dd style={css("margin:0")}>{v.cur.format}</dd>
                  {" "}
                  <dt className="tag">Role</dt>
                  <dd style={css("margin:0;color:rgba(245,245,247,.62)")}>{v.cur.role}</dd>
                  {" "}
                  <dt className="tag">Tools</dt>
                  <dd style={css("margin:0;color:rgba(245,245,247,.62)")}>{v.cur.tools}</dd>
                </dl>
                {" "}
                <div style={css("flex:999 1 480px;min-width:0")}>
                  <p className="tag" style={css("margin:0 0 14px")}>Overview</p>
                  {" "}
                  <p style={css("margin:0 0 28px;font-size:clamp(19px,1.7vw,24px);line-height:1.45;letter-spacing:-.01em")}>{v.cur.overview}</p>
                  {" "}
                  <p className="tag" style={css("margin:0 0 14px")}>What's in the film</p>
                  {" "}
                  <ul style={css("margin:0 0 28px;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px")}>
                    {(v.cur.beats || []).map((b, $index) => (
                      <React.Fragment key={$index}>
                        <li style={css("display:flex;gap:14px;color:rgba(245,245,247,.78)")}>
                          <span className="mono" style={css("color:#F5F5F7;flex:0 0 28px")}>{b.n}</span>
                          <span>{b.text}</span>
                        </li>
                      </React.Fragment>
                    ))}
                  </ul>
                  {" "}
                  <div style={css("display:flex;gap:8px;flex-wrap:wrap")}>
                    {(v.cur.tags || []).map((t, $index) => (
                      <React.Fragment key={$index}>
                        <span style={css("border:1px solid rgba(245,245,247,.14);border-radius:999px;padding:6px 14px;font-size:13px;color:rgba(245,245,247,.78)")}>{t}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
              {" "}
              <nav aria-label="More projects" style={css("margin-top:88px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px")}>
                <button type="button" className="card glass-card" onClick={v.goPrev} style={css("padding:26px 28px")}>
                  <span className="tag">← Previous project</span>
                  <span style={css("display:block;margin-top:10px;font-weight:600;font-size:28px;letter-spacing:-.03em")}>{v.prevTitle}</span>
                </button>
                {" "}
                <button type="button" className="card glass-card" onClick={v.goNext} style={css("padding:26px 28px;text-align:right")}>
                  <span className="tag">Next project →</span>
                  <span style={css("display:block;margin-top:10px;font-weight:600;font-size:28px;letter-spacing:-.03em")}>{v.nextTitle}</span>
                </button>
              </nav>
              {" "}
              <div style={css("margin-top:96px;text-align:center")}>
                <h2 style={css("margin:0;font-weight:700;font-size:clamp(40px,5vw,72px);line-height:.95;letter-spacing:-.05em")}>
                  Like what you see?
                  <br />
                  <span className="dim">Let's make yours move.</span>
                </h2>
                {" "}
                <div style={css("display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:32px")}>
                  <a className="pill pill-w" href="/#contact">Start a Project</a>
                  {" "}
                  <a className="pill pill-d" href={v.waHref} {...ext(v.waHref)}>Message on WhatsApp</a>
                </div>
              </div>
            </main>
          </>
        ) : null}
        {" "}
        <footer style={css("border-top:1px solid rgba(245,245,247,.08)")}>
          <div style={css("max-width:1180px;margin:0 auto;padding:28px 24px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap")}>
            <p style={css("margin:0;font-size:13px;color:rgba(245,245,247,.62)")}>© 2026 Vishal. All rights reserved.</p>
            {" "}
            <a href="/" style={css("font-size:13px;font-weight:600;text-decoration:none")}>Back to home ↑</a>
          </div>
        </footer>
      </div>
      </>
    );
  }
}
