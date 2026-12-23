// ServiceSocial page — route: /services/social
// Converted from the design's Service-social artboard.
//  - The logic (state, animations, handlers) is the `Component` class below.
//  - The markup is in render(), at the bottom. Values written as {v.something}
//    come from renderVals().
//  - The page's CSS lives in ./ServiceSocial.css
import React from 'react';
import { DCLogic, css, ext } from '../lib/dc.js';
import pageCss from './ServiceSocial.css?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { vid: -1 };
    this.D = {"work": [{"id": "ep1", "title": "Revolution OF A.I EP01", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-ep1.mp4", "prev": "/media/ugc-ep1-preview.mp4", "poster": "/media/ugc-ep1-poster.jpg", "length": "00:58", "tag": "UGC series", "v": true}, {"id": "ep2", "title": "Revolution OF A.I EP02", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-ep2.mp4", "prev": "/media/ugc-ep2-preview.mp4", "poster": "/media/ugc-ep2-poster.jpg", "length": "00:55", "tag": "UGC series", "v": true}, {"id": "adoptugc", "title": "AI Adoption UGC", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-adopt.mp4", "prev": "/media/ugc-adopt-preview.mp4", "poster": "/media/ugc-adopt-poster.jpg", "length": "01:12", "tag": "UGC", "v": true}, {"id": "adoptsol", "title": "UGC AI Adoption Solution", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-adoptsol.mp4", "prev": "/media/ugc-adoptsol-preview.mp4", "poster": "/media/ugc-adoptsol-poster.jpg", "length": "00:56", "tag": "UGC", "v": true}, {"id": "career", "title": "Promotion Of Career Path Quiz", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-career.mp4", "prev": "/media/ugc-career-preview.mp4", "poster": "/media/ugc-career-poster.jpg", "length": "00:25", "tag": "UGC", "v": true}, {"id": "crm", "title": "Avatar CRM", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-crm.mp4", "prev": "/media/ugc-crm-preview.mp4", "poster": "/media/ugc-crm-poster.jpg", "length": "01:21", "tag": "UGC", "v": true}, {"id": "quiz", "title": "Learning Quiz Reel", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-quiz.mp4", "prev": "/media/ugc-quiz-preview.mp4", "poster": "/media/ugc-quiz-poster.jpg", "length": "00:34", "tag": "UGC", "v": true}, {"id": "talk", "title": "Talking Head Reel", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-talk.mp4", "prev": "/media/ugc-talk-preview.mp4", "poster": "/media/ugc-talk-poster.jpg", "length": "01:18", "tag": "UGC", "v": true}, {"id": "manifest", "title": "Manifestation without Skills UGC", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-manifest.mp4", "prev": "/media/ugc-manifest-preview.mp4", "poster": "/media/ugc-manifest-poster.jpg", "length": "00:42", "tag": "UGC", "v": true}, {"id": "script1", "title": "UGC Script 1", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-script-1.mp4", "prev": "/media/ugc-script-1-preview.mp4", "poster": "/media/ugc-script-1-poster.jpg", "length": "00:40", "tag": "UGC", "v": true}, {"id": "script2", "title": "UGC Script 2", "meta": "UGC Reel \u00b7 9:16", "src": "/media/ugc-script-2.mp4", "prev": "/media/ugc-script-2-preview.mp4", "poster": "/media/ugc-script-2-poster.jpg", "length": "00:47", "tag": "UGC", "v": true}], "slots": 1, "service": "UGC & Reels", "ratio": "9:16"};
    this.muteRef = (el) => { if (el) { el.muted = true; el.defaultMuted = true; const p = el.play(); if (p && p.catch) p.catch(() => {}); } };
    this.playerRef = (el) => { if (el) { el.muted = false; el.currentTime = 0; const p = el.play(); if (p && p.catch) p.catch(() => {}); } };
  }
  renderVals() {
    const D = this.D, v = this.state.vid;
    const work = D.work.map((w, i) => ({ ...w, fit: w.v && D.ratio !== '9:16' ? 'object-fit:contain;background:#050505' : 'object-fit:cover', aria: 'Watch ' + w.title + ' with sound', open: () => this.setState({ vid: i }) }));
    const cur = v >= 0 ? D.work[v] : null;
    return {
      work, slots: Array.from({ length: D.slots }, (_, i) => ({ i })),
      boxStyle: cur && cur.v ? 'width:min(100%,calc((100vh - 140px) * 0.5625))' : 'width:100%;max-width:1200px',
      vidStyle: 'display:block;width:100%;aspect-ratio:' + (cur && cur.v ? '9/16' : '16/9') + ';border-radius:16px;border:1px solid rgba(245,245,247,.1);background:#000',
      vidOpen: !!cur, vidSrc: cur ? cur.src : '', vidPoster: cur ? cur.poster : '', vidTitle: cur ? cur.title + ' · ' + cur.meta : '',
      muteRef: this.muteRef, playerRef: this.playerRef,
      closeVid: () => this.setState({ vid: -1 })
    };
  }
}

export default class ServiceSocial extends Component {
  static defaultProps = {};
  static title = "Vishal — UGC & Reels";

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{pageCss}</style>
      <div style={css("width:100%;min-height:960px;background:#0A0A0A;color:#F5F5F7;font-family:'Rethink Sans',system-ui,sans-serif;font-size:17px;line-height:1.5")}>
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
              <a className="pill pill-d" href="/work" style={css("min-height:40px;padding:0 18px;font-size:14px")}>All work</a>
              {" "}
              <a className="pill pill-w" href="/#contact" style={css("min-height:40px;padding:0 18px;font-size:14px")}>Let's Collaborate</a>
            </div>
          </nav>
        </header>
        {" "}
        <main style={css("max-width:1180px;margin:0 auto;padding:40px 24px 120px")}>
          <nav aria-label="Services" className="rise" style={css("display:flex;gap:8px;flex-wrap:wrap;margin-bottom:80px")}>
            <a className="svc" href="/services/editing">Editing</a>
            <a className="svc" href="/services/motion">Motion</a>
            <a className="svc" href="/services/ai">AI</a>
            <a className="svc" href="/services/real-estate">Real Estate</a>
            <a className="svc" href="/services/events">Events</a>
            <a className="svc on" href="/services/social" aria-current="page">Social</a>
          </nav>
          {" "}
          <section aria-labelledby="svc-h" style={css("display:flex;justify-content:space-between;align-items:flex-end;gap:40px;flex-wrap:wrap")}>
            <div style={css("max-width:820px")}>
              <span className="eyebrow rise">Service 06 / 06 · Social</span>
              {" "}
              <h1 id="svc-h" className="rise2" style={css("margin:28px 0 0;font-weight:700;font-size:clamp(56px,8vw,128px);line-height:.92;letter-spacing:-.055em")}>
                UGC & Reels
                <br />
                <span className="grad">Made to be watched twice.</span>
              </h1>
            </div>
            {" "}
            <div className="rise3" style={css("max-width:360px")}>
              <p style={css("margin:0 0 24px;color:rgba(245,245,247,.78)")}>
                Authentic, platform-native content for Reels and Shorts — shot and edited to stop the scroll.
              </p>
              {" "}
              <div style={css("display:flex;gap:10px;flex-wrap:wrap")}>
                <a className="pill pill-w" href="/#contact">Start a project</a>
                <a className="pill pill-d" href="https://wa.me/918097963016?text=Hi%20Vishal%2C%20I%27m%20interested%20in%20UGC%20%26%20Reels%20%E2%80%94%20can%20we%20talk%3F" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>
          </section>
          {" "}
          <section aria-labelledby="work-h" style={css("margin-top:96px")}>
            <div style={css("display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:28px")}>
              <h2 id="work-h" style={css("margin:0;font-weight:600;font-size:clamp(36px,4.4vw,64px);line-height:1;letter-spacing:-.045em")}>
                Selected work.
                <br />
                <span className="dim">Click to watch with sound.</span>
              </h2>
              {" "}
              <a href="/work" style={css("text-decoration:none;font-weight:600;font-size:14px")}>See all work →</a>
            </div>
            {" "}
            <ul style={css("list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:20px")}>
              {(v.work || []).map((w, $index) => (
                <React.Fragment key={$index}>
                  <li>
                    <button type="button" className="card glass-card" onClick={w.open} aria-label={w.aria}>
                      <div style={css("overflow:hidden;border-radius:18px")}>
                        <div className="ph" style={css("aspect-ratio:9/16;border-radius:18px")}>
                          <video ref={v.muteRef} src={w.prev} poster={w.poster} autoPlay="autoplay" muted="muted" loop="loop" playsInline="playsinline" preload="metadata" aria-hidden="true" style={css(`position:absolute;inset:0;width:100%;height:100%;display:block;${w.fit}`)} />
                          {" "}
                          <span className="eyebrow" style={css("position:absolute;top:14px;right:14px;background:rgba(10,10,10,.65);backdrop-filter:blur(8px)")}>● {w.tag}</span>
                          {" "}
                          <span className="eyebrow" style={css("position:absolute;left:14px;bottom:14px;background:rgba(10,10,10,.65);backdrop-filter:blur(8px)")}>▶ Watch with sound</span>
                        </div>
                      </div>
                      {" "}
                      <div style={css("display:flex;justify-content:space-between;align-items:flex-end;gap:16px;padding:18px 10px 8px")}>
                        <div>
                          <p style={css("margin:0;font-weight:600;font-size:24px;letter-spacing:-.025em")}>{w.title}</p>
                          <p style={css("margin:2px 0 0;font-size:14px;color:rgba(245,245,247,.62)")}>{w.meta}</p>
                        </div>
                        {" "}
                        <span className="mono">{w.length}</span>
                      </div>
                    </button>
                  </li>
                </React.Fragment>
              ))}
              {" "}
              {(v.slots || []).map((sl, $index) => (
                <React.Fragment key={$index}>
                  <li>
                    <div style={css("border:1.5px dashed rgba(245,245,247,.18);border-radius:26px;padding:10px")}>
                      <div className="ph" style={css("aspect-ratio:9/16;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:24px")}>
                        <span aria-hidden="true" style={css("width:48px;height:48px;border-radius:50%;border:1px solid rgba(245,245,247,.2);display:flex;align-items:center;justify-content:center;font-size:22px;color:rgba(245,245,247,.6)")}>+</span>
                        {" "}
                        <span className="mono">[ Add a social project · 9:16 ]</span>
                      </div>
                      {" "}
                      <div style={css("padding:18px 10px 8px")}>
                        <p style={css("margin:0;font-weight:600;font-size:24px;letter-spacing:-.025em;color:rgba(245,245,247,.42)")}>[Project title]</p>
                        <p style={css("margin:2px 0 0;font-size:14px;color:rgba(245,245,247,.42)")}>[Client] · [Year]</p>
                      </div>
                    </div>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </section>
          {" "}
          <section aria-labelledby="inc-h" style={css("margin-top:120px;display:flex;gap:clamp(40px,6vw,96px);flex-wrap:wrap")}>
            <div style={css("flex:1 1 300px")}>
              <h2 id="inc-h" style={css("margin:0 0 24px;font-weight:600;font-size:clamp(36px,4.4vw,64px);line-height:1;letter-spacing:-.045em")}>
                What's
                <br />
                <span className="dim">included.</span>
              </h2>
              {" "}
              <p className="tag" style={css("margin:32px 0 12px")}>Formats</p>
              {" "}
              <div style={css("display:flex;gap:8px;flex-wrap:wrap")}>
                <span style={css("border:1px solid rgba(245,245,247,.14);border-radius:999px;padding:6px 14px;font-size:13px;color:rgba(245,245,247,.78)")}>9:16</span>
                <span style={css("border:1px solid rgba(245,245,247,.14);border-radius:999px;padding:6px 14px;font-size:13px;color:rgba(245,245,247,.78)")}>1:1</span>
                <span style={css("border:1px solid rgba(245,245,247,.14);border-radius:999px;padding:6px 14px;font-size:13px;color:rgba(245,245,247,.78)")}>4:5</span>
              </div>
            </div>
            {" "}
            <ul style={css("flex:999 1 520px;min-width:0;margin:0;padding:0;list-style:none;border-top:1px solid rgba(245,245,247,.08)")}>
              <li className="cap" style={css("display:flex;gap:18px;align-items:baseline;padding:18px 0;border-bottom:1px solid rgba(245,245,247,.08);font-size:20px;letter-spacing:-.01em;color:rgba(245,245,247,.86)")}>
                <span className="mono" style={css("flex:0 0 28px")}>01</span>
                <span>UGC video shoots</span>
              </li>
              <li className="cap" style={css("display:flex;gap:18px;align-items:baseline;padding:18px 0;border-bottom:1px solid rgba(245,245,247,.08);font-size:20px;letter-spacing:-.01em;color:rgba(245,245,247,.86)")}>
                <span className="mono" style={css("flex:0 0 28px")}>02</span>
                <span>UGC video editing</span>
              </li>
              <li className="cap" style={css("display:flex;gap:18px;align-items:baseline;padding:18px 0;border-bottom:1px solid rgba(245,245,247,.08);font-size:20px;letter-spacing:-.01em;color:rgba(245,245,247,.86)")}>
                <span className="mono" style={css("flex:0 0 28px")}>03</span>
                <span>Instagram Reels</span>
              </li>
              <li className="cap" style={css("display:flex;gap:18px;align-items:baseline;padding:18px 0;border-bottom:1px solid rgba(245,245,247,.08);font-size:20px;letter-spacing:-.01em;color:rgba(245,245,247,.86)")}>
                <span className="mono" style={css("flex:0 0 28px")}>04</span>
                <span>YouTube Shorts</span>
              </li>
              <li className="cap" style={css("display:flex;gap:18px;align-items:baseline;padding:18px 0;border-bottom:1px solid rgba(245,245,247,.08);font-size:20px;letter-spacing:-.01em;color:rgba(245,245,247,.86)")}>
                <span className="mono" style={css("flex:0 0 28px")}>05</span>
                <span>Product-focused content</span>
              </li>
              <li className="cap" style={css("display:flex;gap:18px;align-items:baseline;padding:18px 0;border-bottom:1px solid rgba(245,245,247,.08);font-size:20px;letter-spacing:-.01em;color:rgba(245,245,247,.86)")}>
                <span className="mono" style={css("flex:0 0 28px")}>06</span>
                <span>Brand promotions</span>
              </li>
              <li className="cap" style={css("display:flex;gap:18px;align-items:baseline;padding:18px 0;border-bottom:1px solid rgba(245,245,247,.08);font-size:20px;letter-spacing:-.01em;color:rgba(245,245,247,.86)")}>
                <span className="mono" style={css("flex:0 0 28px")}>07</span>
                <span>Social media campaigns</span>
              </li>
            </ul>
          </section>
          {" "}
          <nav aria-label="Other services" style={css("margin-top:120px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px")}>
            <a className="card glass-card" href="/services/events" style={css("padding:26px 28px;text-decoration:none")}>
              <span className="tag">← Previous service</span>
              <span style={css("display:block;margin-top:10px;font-weight:600;font-size:28px;letter-spacing:-.03em")}>Exhibitions & Events</span>
            </a>
            {" "}
            <a className="card glass-card" href="/services/editing" style={css("padding:26px 28px;text-align:right;text-decoration:none")}>
              <span className="tag">Next service →</span>
              <span style={css("display:block;margin-top:10px;font-weight:600;font-size:28px;letter-spacing:-.03em")}>Video Editing & Post</span>
            </a>
          </nav>
          {" "}
          <section style={css("margin-top:110px;text-align:center")}>
            <h2 style={css("margin:0;font-weight:700;font-size:clamp(40px,5vw,76px);line-height:.95;letter-spacing:-.05em")}>
              Need ugc?
              <br />
              <span className="grad">Let's make it move.</span>
            </h2>
            {" "}
            <div style={css("display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:32px")}>
              <a className="pill pill-w" href="/#contact">Start a Project</a>
              <a className="pill pill-d" href="https://wa.me/918097963016?text=Hi%20Vishal%2C%20I%27m%20interested%20in%20UGC%20%26%20Reels%20%E2%80%94%20can%20we%20talk%3F" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
            </div>
          </section>
        </main>
        {" "}
        <footer style={css("border-top:1px solid rgba(245,245,247,.08)")}>
          <div style={css("max-width:1180px;margin:0 auto;padding:28px 24px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap")}>
            <p style={css("margin:0;font-size:13px;color:rgba(245,245,247,.62)")}>© 2026 Vishal. All rights reserved.</p>
            {" "}
            <a href="/" style={css("font-size:13px;font-weight:600;text-decoration:none")}>Back to home ↑</a>
          </div>
        </footer>
        {" "}
        {v.vidOpen ? (
          <>
            <div role="dialog" aria-modal="true" aria-label={v.vidTitle} style={css("position:fixed;inset:0;z-index:60;background:rgba(6,6,6,.94);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:clamp(16px,4vw,64px)")}>
              <div style={css(v.boxStyle)}>
                <div style={css("display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px")}>
                  <span className="eyebrow">{v.vidTitle}</span>
                  {" "}
                  <button type="button" onClick={v.closeVid} aria-label="Close video" style={css("cursor:pointer;background:#111;border:1px solid rgba(245,245,247,.16);color:#F5F5F7;border-radius:50%;width:48px;height:48px;font-size:20px")}>×</button>
                </div>
                {" "}
                <video ref={v.playerRef} src={v.vidSrc} poster={v.vidPoster} controls="controls" loop="loop" playsInline="playsinline" preload="auto" aria-label={v.vidTitle} style={css(v.vidStyle)} />
              </div>
            </div>
          </>
        ) : null}
      </div>
      </>
    );
  }
}
