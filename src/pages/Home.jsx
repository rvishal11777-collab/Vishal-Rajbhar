// Home page — route: /
// Converted from the design's Main artboard.
//  - The logic (state, animations, handlers) is the `Component` class below.
//  - The markup is in render(), at the bottom. Values written as {v.something}
//    come from renderVals().
//  - The page's CSS lives in ./Home.css
import React from 'react';
import { DCLogic, css, ext } from '../lib/dc.js';
import pageCss from './Home.css?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { type: '', sent: false, errs: {}, vid: null, img: null, menu: false, step: 0, procIn: false, counted: 0 };
    this.offset = 0; this.dir = 0; this.nudge = 0; this.raf = 0;
    this.smoothing = false; this.cur = 0; this.target = 0;
    this.trackRef = (el) => { this.track = el; };
    this.ringRef = (el) => { this.ring = el; };
    this.glowRef = (el) => { this.glow = el; };
    this.dotRef = (el) => { this.dot = el; };
    this.revealRef = (el) => { this.reveal = el; };
    this.procRef = (el) => { this.proc = el; };
    this.rootRef = (el) => { this.root = el; };
    this.heroBgRef = (el) => { this.heroBg = el; };
    this.pinRef = (el) => { this.pin = el; };
    this.deviceRef = (el) => { this.device = el; };
    this.devP = 0;
    this.workPin = []; this.workCard = []; this.workP = [0, 0, 0];
    this.workPinRefs = [0, 1, 2].map((i) => (el) => { this.workPin[i] = el; });
    this.workCardRefs = [0, 1, 2].map((i) => (el) => { this.workCard[i] = el; });
    this.previewRef = (el) => { this.preview = el; if (el) { el.muted = true; el.defaultMuted = true; } };
    this.progRef = (el) => { this.prog = el; };
    this.tcRef = (el) => { this.tc = el; };
    this.VIDS = {
      reel: { src: '/media/showreel.mp4', poster: '/media/reel-poster.jpg', title: 'Vishal showreel 2026', label: 'The Creative Showreel · 00:50' },
      aboutv: { src: '/media/about-vertical.mp4', poster: '/media/about-vertical-poster.jpg', title: 'Vishal — portfolio film', label: 'Vishal · Portfolio film', v: true },
      colab: { src: '/media/colab-ai.mp4', poster: '/media/colab-ai-poster.jpg', title: 'COLAB A.I — Colab Platforms, 2026', label: 'COLAB A.I · Colab Platforms · 2026' },
      corp: { src: '/media/corp-tech.mp4', poster: '/media/corp-tech-poster.jpg', title: 'Corporate Tech Showcase — SocialBuzz Technologies', label: 'Corporate Tech Showcase · SocialBuzz Technologies' },
      mascot: { src: '/media/mascot.mp4', poster: '/media/mascot-poster.jpg', title: 'Esports Mascot Teaser — AI cinematic clip', label: 'Esports Mascot Teaser · AI cinematic clip', v: true },
      fang: { src: '/media/fang.mp4', poster: '/media/fang-poster.jpg', title: 'Fang Introduction — Collab Esports mascot', label: 'Fang Introduction · AI story frame' },
      avatar: { src: '/media/avatar-ai.mp4', poster: '/media/avatar-ai-poster.jpg', title: 'AVATAR A.I — Avatar Learning, 2026', label: 'AVATAR A.I · Avatar Learning · 2026' }
    };
    this.fangRef = (el) => { this.fang = el; if (el) { el.muted = true; el.defaultMuted = true; if (this.vio) this.vio.observe(el); } };
    this.aboutReelRef = (el) => { this.aboutReel = el; if (el) { el.muted = true; el.defaultMuted = true; if (this.vio) this.vio.observe(el); } };
    this.mascotRef = (el) => { this.mascot = el; if (el) { el.muted = true; el.defaultMuted = true; if (this.vio) this.vio.observe(el); } };
    this.corpRef = (el) => { this.corp = el; if (el) { el.muted = true; el.defaultMuted = true; if (this.vio) this.vio.observe(el); } };
    this.avatarRef = (el) => { this.avatar = el; if (el) { el.muted = true; el.defaultMuted = true; if (this.vio) this.vio.observe(el); } };
    this.colabRef = (el) => { this.colab = el; if (el) { el.muted = true; el.defaultMuted = true; if (this.vio) this.vio.observe(el); } };
    this.vis = new Map();
    this.playIfVisible = (v) => { if (v && !this.reelVid && this.vis.get(v) !== false) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } };
    this.reelVidRef = (el) => {
      this.reelVid = el;
      if (el) {
        el.currentTime = 0; el.muted = false;
        const p = el.play(); if (p && p.catch) p.catch(() => {});
        [this.preview, this.corp, this.colab, this.avatar, this.mascot, this.fang, this.aboutReel].forEach((v) => v && v.pause());
      } else [this.preview, this.corp, this.colab, this.avatar, this.mascot, this.fang, this.aboutReel].forEach((v) => this.playIfVisible(v));
    };
    this.stepEls = [];
    this.stepRefs = [0, 1, 2, 3, 4].map((i) => (el) => { this.stepEls[i] = el; });
  }
  componentDidMount() {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const se = document.scrollingElement || document.documentElement;
    const fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
    const onCanvas = () => (window.innerHeight || 900) > 2200;
    this.setVh = () => { if (this.root) this.root.style.setProperty('--vh', (onCanvas() ? 900 : window.innerHeight) + 'px'); };
    this.setVh();
    window.addEventListener('resize', this.setVh);

    // 1) Reveal-on-enter: elements rise / tilt / scale / wipe in as they enter the viewport.
    if (this.root && !reduce && 'IntersectionObserver' in window) {
      this.root.classList.add('anim');
      const els = this.root.querySelectorAll('.rv-rise,.rv-tilt,.rv-scale,.rv-stagger,.rv-wipe');
      this.io = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in'); this.io.unobserve(en.target);
          if (en.target.querySelector && en.target.querySelector('[data-count]') === null && en.target.textContent.indexOf('Exhibition clients') > -1 && !this.state.counted) this.countUp();
        }
      }), { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      els.forEach((el) => this.io.observe(el));
    } else this.setState({ counted: 1 });

    // 2) Smooth, inertial wheel scrolling (Lenis-style). Only in a real browser window, never on the design canvas.
    const canSmooth = () => !reduce && fine && se.clientHeight < 2200 && se.scrollHeight - se.clientHeight > 50;
    this.onWheel = (e) => {
      if (!canSmooth() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.target && e.target.closest && e.target.closest('textarea,select,[role=dialog]')) return;
      e.preventDefault();
      if (!this.smoothing) { this.cur = se.scrollTop; this.target = se.scrollTop; }
      const dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? se.clientHeight : 1);
      this.target = Math.max(0, Math.min(se.scrollHeight - se.clientHeight, this.target + dy));
      this.smoothing = true;
    };
    window.addEventListener('wheel', this.onWheel, { passive: false });
    // Anchor links glide instead of jumping.
    this.onClick = (e) => {
      const a = e.target && e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      const y = Math.max(0, el.getBoundingClientRect().top + se.scrollTop - (id === 'top' ? 0 : 90));
      if (canSmooth()) { if (!this.smoothing) this.cur = se.scrollTop; this.target = Math.min(y, se.scrollHeight - se.clientHeight); this.smoothing = true; }
      else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    };
    document.addEventListener('click', this.onClick);

    // Showreel preview: muted loop that only plays while on screen.
    // Same for project cards that carry a video (e.g. COLAB A.I).
    const vids = [this.preview, this.corp, this.colab, this.avatar, this.mascot, this.fang, this.aboutReel].filter(Boolean);
    if ('IntersectionObserver' in window) {
      this.vio = new IntersectionObserver((ents) => ents.forEach((en) => {
        this.vis.set(en.target, en.isIntersecting);
        if (en.isIntersecting) this.playIfVisible(en.target); else en.target.pause();
      }), { threshold: 0.15 });
      vids.forEach((v) => this.vio.observe(v));
    } else vids.forEach((v) => this.playIfVisible(v));

    // Touch: drag the On-the-ground carousel with a finger (arrows still work by tap).
    if (this.track && this.track.parentElement) {
      const region = this.track.parentElement;
      let startX = null, lastX = 0, moved = 0;
      this.onTouchStart = (e) => { const t = e.touches[0]; startX = lastX = t.clientX; moved = 0; this.dir = 0; };
      this.onTouchMove = (e) => {
        if (startX === null) return;
        const x = e.touches[0].clientX, dx = lastX - x; lastX = x; moved += Math.abs(dx);
        if (moved > 6) {
          const cs = getComputedStyle(this.track);
          const pad = parseFloat(cs.paddingLeft) || 0, gap = parseFloat(cs.columnGap) || 20;
          const half = (this.track.scrollWidth - pad + gap) / 2;
          this.offset = (((this.offset + dx) % half) + half) % half;
          this.track.style.transform = 'translate3d(' + (-this.offset) + 'px,0,0)';
        }
      };
      this.onTouchEnd = () => { startX = null; };
      region.addEventListener('touchstart', this.onTouchStart, { passive: true });
      region.addEventListener('touchmove', this.onTouchMove, { passive: true });
      region.addEventListener('touchend', this.onTouchEnd, { passive: true });
      region.style.touchAction = 'pan-y';
      this.swipeRegion = region;
    }

    // 3) One animation loop: smooth scroll + carousel + hero parallax.
    const SPEED = 0.28;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(now - last, 50); last = now;
      if (this.smoothing) {
        const k = 1 - Math.pow(1 - 0.1, dt / 16.67);
        this.cur += (this.target - this.cur) * k;
        if (Math.abs(this.target - this.cur) < 0.5) { this.cur = this.target; this.smoothing = false; }
        se.scrollTop = this.cur;
      }
      let move = this.dir * SPEED * dt;
      if (this.nudge !== 0) { const st = Math.sign(this.nudge) * Math.min(Math.abs(this.nudge), 0.9 * dt); this.nudge -= st; move += st; }
      if (move && this.track) {
        const cs = getComputedStyle(this.track);
        const pad = parseFloat(cs.paddingLeft) || 0, gap = parseFloat(cs.columnGap) || 20;
        const half = (this.track.scrollWidth - pad + gap) / 2;
        this.offset = (((this.offset + move) % half) + half) % half;
        this.track.style.transform = 'translate3d(' + (-this.offset) + 'px,0,0)';
      }
      if (this.preview && this.prog && this.preview.duration) {
        const t = this.preview.currentTime, d = this.preview.duration;
        this.prog.style.width = (t / d * 100).toFixed(2) + '%';
        if (this.tc) { const sec = Math.floor(t); this.tc.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
      }
      // Scroll-driven tilt (pinned stages): 18deg / 60px / 0.8 -> flat, smoothed toward the scroll position.
      const tilt = (pin, el, cur) => {
        if (!pin || !el) return cur;
        let target = 1;
        if (!reduce && !onCanvas()) {
          const vh = window.innerHeight;
          target = Math.max(0, Math.min(1, (vh * 0.6 - pin.getBoundingClientRect().top) / (vh * 1.05)));
        }
        let p = cur + (target - cur) * (1 - Math.pow(1 - 0.12, dt / 16.67));
        if (Math.abs(target - p) < 0.0005) p = target;
        const inv = 1 - p;
        const tf = 'translate3d(0,' + (60 * inv).toFixed(2) + 'px,0) rotateX(' + (18 * inv).toFixed(3) + 'deg) scale(' + (0.8 + 0.2 * p).toFixed(4) + ')';
        if (el._tf !== tf) { el.style.transform = tf; el._tf = tf; }
        return p;
      };
      this.devP = tilt(this.pin, this.device, this.devP);
      // Selected Work: stacked cards. Each tilts up as it rises from the bottom of the screen to its resting spot
      // (96px from the top), then the next card rides up over it while it sinks back a touch.
      const vhW = window.innerHeight;
      for (let i = 0; i < 3; i++) {
        const m = this.workPin[i], el = this.workCard[i];
        if (!m || !el) continue;
        let target = 1;
        if (!reduce && !onCanvas()) target = Math.max(0, Math.min(1, (vhW - m.getBoundingClientRect().top) / (vhW - 150)));
        let p = this.workP[i] + (target - this.workP[i]) * (1 - Math.pow(1 - 0.12, dt / 16.67));
        if (Math.abs(target - p) < 0.0005) p = target;
        this.workP[i] = p;
      }
      for (let i = 0; i < 3; i++) {
        const el = this.workCard[i];
        if (!el) continue;
        const p = this.workP[i], inv = 1 - p;
        const cover = i < 2 && this.workCard[i + 1] ? this.workP[i + 1] : 0;
        const sc = (0.8 + 0.2 * p) * (1 - 0.06 * cover);
        const tf = 'perspective(1800px) translate3d(0,' + (60 * inv).toFixed(2) + 'px,0) rotateX(' + (18 * inv).toFixed(3) + 'deg) scale(' + sc.toFixed(4) + ')';
        if (el._tf !== tf) { el.style.transform = tf; el._tf = tf; }
        const fl = 'brightness(' + (1 - 0.45 * cover).toFixed(3) + ')';
        if (el._fl !== fl) { el.style.filter = fl; el._fl = fl; }
      }
      if (this.heroBg && !reduce && se.clientHeight < 2200) {
        const y = Math.min(se.scrollTop, 1200);
        this.heroBg.style.transform = 'translate3d(0,' + (y * 0.3) + 'px,0) scale(' + (1 + y * 0.00008) + ')';
      }
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);

    // 4) Scroll-linked: word-by-word headline + active process step.
    this.onScroll = () => {
      const vh = window.innerHeight || 900;
      if (!this.smoothing) { this.cur = se.scrollTop; this.target = se.scrollTop; }
      if (this.reveal) {
        const words = this.reveal.querySelectorAll('.rv');
        const r = this.reveal.getBoundingClientRect();
        const p = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
        words.forEach((w, i) => { w.style.color = (i + 0.5) / words.length <= p ? '#F5F5F7' : 'rgba(245,245,247,.24)'; w.style.transition = 'color .6s cubic-bezier(.16,1,.3,1)'; });
      }
      let best = this.state.step, bestD = Infinity;
      this.stepEls.forEach((el, i) => { if (!el) return; const r = el.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - vh * 0.45); if (d < bestD) { bestD = d; best = i; } });
      if (best !== this.state.step) this.setState({ step: best });
      if (!this.state.procIn && this.proc && this.proc.getBoundingClientRect().top < vh * 0.8) this.setState({ procIn: true });
    };
    document.addEventListener('scroll', this.onScroll, true);
    window.addEventListener('resize', this.onScroll);
    this.onScroll();

    // 5) Liquid-glass cursor: a refracting glass lens that trails the pointer, a crisp dot on the exact point,
    //    and a soft glow that rises with speed and when hovering anything clickable. Desktop browser only.
    const realWindow = fine && se.clientHeight < 2200;
    if (realWindow && this.ring && this.dot) {
      if (this.root) this.root.classList.add('has-cursor');
      const ua = navigator.userAgent || '';
      if (/Chrome|Chromium|Edg\//.test(ua) && !/Firefox/.test(ua)) this.ring.style.backdropFilter = 'url(#lq1)';
      this.mx = -200; this.my = -200; this.cx = -200; this.cy = -200;
      this.scale = 0.46; this.glowV = 0; this.hover = false; this.shown = false; this.down = false;
      this.onMove = (e) => {
        this.mx = e.clientX; this.my = e.clientY;
        if (!this.shown) { this.cx = this.mx; this.cy = this.my; this.shown = true; this.ring.style.opacity = '1'; this.dot.style.opacity = '1'; }
        const t = e.target && e.target.closest && e.target.closest('a,button,[role=button],label,select');
        if (!!t !== this.hover) {
          this.hover = !!t;
          const d = this.hover ? 0 : 6;
          this.dot.style.width = d + 'px'; this.dot.style.height = d + 'px'; this.dot.style.margin = (-d / 2) + 'px 0 0 ' + (-d / 2) + 'px';
        }
      };
      this.onLeave = () => { this.shown = false; this.ring.style.opacity = '0'; this.dot.style.opacity = '0'; };
      this.onDown = () => { this.down = true; };
      this.onUp = () => { this.down = false; };
      document.addEventListener('mousemove', this.onMove);
      document.addEventListener('mouseleave', this.onLeave);
      document.addEventListener('mousedown', this.onDown);
      document.addEventListener('mouseup', this.onUp);
      let lt = performance.now();
      const follow = (now) => {
        const dt = Math.min(now - lt, 50); lt = now;
        const k = 1 - Math.pow(1 - 0.2, dt / 16.67);
        const px = this.cx, py = this.cy;
        this.cx += (this.mx - this.cx) * k; this.cy += (this.my - this.cy) * k;
        const vx = (this.cx - px) / Math.max(dt, 1), vy = (this.cy - py) / Math.max(dt, 1);
        const speed = Math.hypot(vx, vy);                       // px per ms
        const targetScale = (this.hover ? 1 : 0.46) * (this.down ? 0.86 : 1);
        this.scale += (targetScale - this.scale) * (1 - Math.pow(1 - 0.16, dt / 16.67));
        const targetGlow = Math.min(1, (this.hover ? 0.55 : 0) + speed * 0.45);
        this.glowV += (targetGlow - this.glowV) * (1 - Math.pow(1 - 0.12, dt / 16.67));
        const stretch = Math.min(0.16, speed * 0.05);           // liquid squash in the direction of travel
        const ang = Math.atan2(vy, vx) * 180 / Math.PI;
        this.ring.style.transform = 'translate3d(' + this.cx + 'px,' + this.cy + 'px,0) rotate(' + ang + 'deg) scale(' + (this.scale * (1 + stretch)) + ',' + (this.scale * (1 - stretch * 0.7)) + ') rotate(' + (-ang) + 'deg)';
        this.ring.style.boxShadow = 'inset 0 1.5px 1px rgba(255,255,255,.55),inset 0 -6px 14px rgba(255,255,255,.05),inset 0 0 0 1px rgba(255,255,255,' + (0.22 + this.glowV * 0.3).toFixed(3) + '),0 10px 30px -10px rgba(0,0,0,.7),0 0 ' + Math.round(18 + this.glowV * 34) + 'px rgba(255,255,255,' + (this.glowV * 0.28).toFixed(3) + ')';
        if (this.glow) this.glow.style.opacity = this.glowV.toFixed(3);
        this.dot.style.transform = 'translate3d(' + this.mx + 'px,' + this.my + 'px,0)';
        this.raf2 = requestAnimationFrame(follow);
      };
      this.raf2 = requestAnimationFrame(follow);
    }
  }
  countUp() {
    const t0 = performance.now();
    const run = (now) => {
      const p = Math.min(1, (now - t0) / 1600);
      this.setState({ counted: 1 - Math.pow(1 - p, 4) });
      if (p < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf); cancelAnimationFrame(this.raf2);
    if (this.io) this.io.disconnect();
    if (this.vio) this.vio.disconnect();
    if (this.swipeRegion) { this.swipeRegion.removeEventListener('touchstart', this.onTouchStart); this.swipeRegion.removeEventListener('touchmove', this.onTouchMove); this.swipeRegion.removeEventListener('touchend', this.onTouchEnd); }
    window.removeEventListener('wheel', this.onWheel);
    document.removeEventListener('click', this.onClick);
    document.removeEventListener('scroll', this.onScroll, true);
    window.removeEventListener('resize', this.onScroll);
    window.removeEventListener('resize', this.setVh);
    if (this.onMove) {
      document.removeEventListener('mousemove', this.onMove);
      document.removeEventListener('mouseleave', this.onLeave);
      document.removeEventListener('mousedown', this.onDown);
      document.removeEventListener('mouseup', this.onUp);
    }
  }
  pill(on) {
    return 'cursor:pointer;min-height:44px;padding:10px 18px;border-radius:999px;font-size:14px;font-family:inherit;transition:background .3s ease,color .3s ease;' +
      (on ? 'background:#F5F5F7;color:#0A0A0A;border:1px solid #F5F5F7;font-weight:600' : 'background:transparent;color:#F5F5F7;border:1px solid rgba(245,245,247,.16)');
  }
  renderVals() {
    const s = this.state;
    const EASE = 'cubic-bezier(.16,1,.3,1)';
    const services = [
      { href: '/services/editing', tag: 'Editing', title: 'Video Editing & Post', line: 'Short-form, long-form, colour and sound' },
      { href: '/services/motion', tag: 'Motion', title: 'Motion Graphics', line: 'Logo reveals, kinetic type, explainers' },
      { href: '/services/ai', tag: 'AI', title: 'AI Content Creation', line: 'Generative video, concepts and campaigns' },
      { href: '/services/real-estate', tag: 'Production', title: 'Real Estate Shoots & UGC', line: 'Property walkthroughs, listing reels, UGC' },
      { href: '/services/events', tag: 'Events', title: 'Exhibitions & Events', line: 'Coverage, aftermovies, activations' },
      { href: '/services/social', tag: 'Social', title: 'UGC & Reels', line: 'Platform-native content that performs' }
    ];
    const VIDS = this.VIDS;
    const work = [
      { badge: '● Corporate film', ratio: '16:9', title: 'Corporate Tech Showcase', meta: 'SocialBuzz Technologies', tags: ['Tech activation', 'Shoot', 'Edit'],
        preview: '/media/corp-tech-preview.mp4', poster: '/media/corp-tech-poster.jpg', vref: this.corpRef, video: 'corp' },
      { badge: '● Motion', ratio: '16:9', title: 'COLAB A.I', meta: 'Colab Platforms · 2026', tags: ['SaaS Website animation', 'UI motion'],
        preview: '/media/colab-ai-preview.mp4', poster: '/media/colab-ai-poster.jpg', vref: this.colabRef, video: 'colab' },
      { badge: '● Promo', ratio: '16:9', title: 'AVATAR A.I', meta: 'Avatar Learning · 2026', tags: ['Website Promo', 'EdTech edit'],
        preview: '/media/avatar-ai-preview.mp4', poster: '/media/avatar-ai-poster.jpg', vref: this.avatarRef, video: 'avatar' }
    ].map((w, i) => ({
      ...w, pinRef: this.workPinRefs[i], cardRef: this.workCardRefs[i], hasVideo: !!w.preview, noVideo: !w.preview, preview: w.preview || '', poster: w.poster || '', vref: w.vref || null,
      aria: w.video ? 'Play ' + w.title + ' with sound' : 'Open project',
      open: w.video ? (ev) => { ev.preventDefault(); this.setState({ vid: w.video }); } : undefined
    }));
    // Event photos: only your own footage/photos go here.
    const EVIMG = { 'Global Maritime India Summit': '/media/ev-gmis.jpg' };
    const EVALT = { 'Global Maritime India Summit': 'the Paradip Port Authority stall with its large LED wall' };
    const one = ['India International Trade Fair', 'India Energy Week', 'Global Maritime India Summit', 'Plastivision 2023', 'Plastics Expo', 'HIPLEX', 'DERMACON 2024', 'International Solar Festival'].map((name, i) => ({ name, n: 'SC ' + String(i + 1).padStart(2, '0'), img: EVIMG[name] || '', noImg: !EVIMG[name], alt: EVIMG[name] ? 'At ' + name + ': ' + (EVALT[name] || 'event photo') : '' }));
    const loopEvents = one.map((e) => ({ ...e, dup: 'false' })).concat(one.map((e) => ({ ...e, dup: 'true' })));
    const stepData = [
      ['Discover', 'First, the why.', 'The brand, the audience, the platform and what the video has to achieve.'],
      ['Conceptualise', 'Direction before footage.', 'Story, references, mood and shot ideas — agreed before a single frame is captured.'],
      ['Create', 'Camera and AI, side by side.', 'Shooting on the ground, generating AI visuals and building the assets the story needs.'],
      ['Refine', 'Where the craft happens.', 'Editing, animating, grading and sound until every cut earns its place.'],
      ['Deliver', 'Ready for every screen.', 'Exports for each platform and format, on time and as agreed.']
    ];
    const steps = stepData.map(([tag, title, body], i) => ({
      tag, title, body, ref: this.stepRefs[i],
      style: 'display:flex;flex-direction:column;justify-content:flex-end;padding:34px 38px 38px;border-radius:28px;transition:opacity .7s ' + EASE + ';opacity:' + (s.step === i ? '1' : '.42')
    }));
    const lineIn = (d) => 'transition:transform .9s ' + EASE + ' ' + d + 's;transform:translateY(' + (s.procIn ? '0' : '110%') + ')';
    const typeNames = ['Video editing', 'Motion graphics', 'AI content', 'Real estate shoot', 'Event shoot', 'UGC', 'Showreel', 'Logo animation', 'Other'];
    const types = typeNames.map((label) => ({ label, pressed: s.type === label ? 'true' : 'false', style: this.pill(s.type === label), pick: () => this.setState({ type: label }) }));
    const e = s.errs;
    const k = s.counted;
    return {
      services, work, loopEvents, steps, types,
      c50: Math.round(50 * k), c15: Math.round(15 * k), c7: Math.round(7 * k),
      reelStyle: 'display:flex;flex-direction:column;transition:transform .9s ' + EASE + ';transform:translateY(' + (-s.step * 20) + '%)',
      stepBar: 'display:block;height:100%;background:#FFFFFF;transition:width .9s ' + EASE + ';width:' + ((s.step + 1) * 20) + '%',
      procLine1: lineIn(0), procLine2: lineIn(0.12),
      procEyebrow: 'margin:0 0 16px;transition:opacity .9s ' + EASE + ',transform .9s ' + EASE + ';opacity:' + (s.procIn ? '1' : '0') + ';transform:translateY(' + (s.procIn ? '0' : '26px') + ')',
      pinRef: this.pinRef, deviceRef: this.deviceRef,
      previewRef: this.previewRef, progRef: this.progRef, tcRef: this.tcRef, reelVidRef: this.reelVidRef,
      vidBox: s.vid && VIDS[s.vid].v ? 'width:min(100%,calc((var(--vh,900px) - 150px) * 0.5625))' : 'width:100%;max-width:1200px',
      vidStyle: 'display:block;width:100%;aspect-ratio:' + (s.vid && VIDS[s.vid].v ? '9/16' : '16/9') + ';border-radius:16px;border:1px solid rgba(245,245,247,.1);background:#000',
      vidOpen: !!s.vid, vidSrc: s.vid ? VIDS[s.vid].src : '', vidPoster: s.vid ? VIDS[s.vid].poster : '', vidTitle: s.vid ? VIDS[s.vid].title : '', vidLabel: s.vid ? VIDS[s.vid].label : '',
      trackRef: this.trackRef, ringRef: this.ringRef, glowRef: this.glowRef, dotRef: this.dotRef, revealRef: this.revealRef, procRef: this.procRef, rootRef: this.rootRef, heroBgRef: this.heroBgRef,
      rollNext: () => { this.dir = 1; }, rollBack: () => { this.dir = -1; }, stopRoll: () => { this.dir = 0; },
      stepNext: () => { this.nudge += 380; }, stepBack: () => { this.nudge -= 380; },
      sent: s.sent, sending: !!s.sending, sendErr: s.sendErr || '', sendLabel: s.sending ? 'Sending\u2026' : 'Let\u2019s Create Something \u2197',
      errName: e.name || '', errEmail: e.email || '', errMsg: e.msg || '', errType: e.type || '',
      nameInvalid: e.name ? 'true' : 'false', emailInvalid: e.email ? 'true' : 'false', msgInvalid: e.msg ? 'true' : 'false',
      openReel: () => this.setState({ vid: 'reel' }),
      openMascot: () => this.setState({ vid: 'mascot' }), mascotRef: this.mascotRef,
      openFang: () => this.setState({ vid: 'fang' }), fangRef: this.fangRef,
      aboutReelRef: this.aboutReelRef,
      toggleMenu: () => this.setState({ menu: !this.state.menu }),
      closeMenu: () => this.setState({ menu: false }),
      menuOpenStr: s.menu ? 'true' : 'false', menuHidden: s.menu ? 'false' : 'true', menuTab: s.menu ? '0' : '-1',
      menuLabel: s.menu ? 'Close menu' : 'Open menu',
      menuIcon: s.menu ? 'M3 3l12 12M15 3L3 15' : 'M2 6h14M2 12h9',
      menuStyle: 'position:fixed;inset:0;z-index:29;background:rgba(10,10,10,.97);backdrop-filter:blur(12px);padding:104px 24px 32px;display:flex;flex-direction:column;justify-content:space-between;transition:opacity .5s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1);' + (s.menu ? 'opacity:1;transform:none;pointer-events:auto' : 'opacity:0;transform:translateY(-12px);pointer-events:none'),
      menuLinks: [['Work', '#work'], ['Services', '#services'], ['Process', '#process'], ['AI Lab', '#ai'], ['About', '#about'], ['Contact', '#contact']].map(([label, href], i) => ({
        label, href, n: '0' + (i + 1),
        style: 'border-bottom:1px solid rgba(245,245,247,.08);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1);transition-delay:' + (s.menu ? (0.06 + i * 0.05) : 0) + 's;' + (s.menu ? 'opacity:1;transform:none' : 'opacity:0;transform:translateY(20px)')
      })),
      openAboutV: () => this.setState({ vid: 'aboutv' }),
      openStoryboard: () => this.setState({ img: 'sb' }), openCharacter: () => this.setState({ img: 'ch' }), closeImg: () => this.setState({ img: null }),
      imgOpen: !!s.img,
      imgSrc: s.img === 'sb' ? '/media/fang-storyboard.jpg' : s.img === 'ch' ? '/media/fang-character.jpg' : '',
      imgTitle: s.img === 'sb' ? 'Fang teaser · storyboard (18 shots)' : 'Fang · AI character art',
      imgAlt: s.img === 'sb' ? 'Eighteen-panel storyboard for the Fang esports mascot teaser' : 'Fang, the lynx mascot, under a golden spotlight',
      imgStyle: s.img === 'sb' ? 'display:block;width:min(100%,900px);height:auto;border-radius:12px' : 'display:block;max-width:100%;max-height:calc(var(--vh,900px) - 120px);border-radius:12px',
      closeVid: () => this.setState({ vid: null }),
      submit: (ev) => {
        ev.preventDefault();
        const f = ev.target.elements; const errs = {};
        if (!f.name.value.trim()) errs.name = 'Add your name so I know who I’m talking to.';
        if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) errs.email = 'That email doesn’t look right — check for a typo.';
        if (!s.type) errs.type = 'Pick the closest project type.';
        if (f.message.value.trim().length < 10) errs.msg = 'A line or two about the project helps me reply properly.';
        if (Object.keys(errs).length) { this.setState({ errs, sent: false, sendErr: '' }); return; }
        const url = (this.props.leadsUrl || '').trim();
        if (!url) { this.setState({ errs, sent: true, sendErr: '' }); return; }   // not connected yet: demo only
        const payload = {
          name: f.name.value, email: f.email.value, company: f.company.value, projectType: s.type,
          budget: f.budget.value, timeline: f.timeline.value, message: f.message.value,
          website: f.website ? f.website.value : '', page: String(window.location.href), source: 'Website form'
        };
        this.setState({ errs, sending: true, sendErr: '' });
        fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
          .then((r) => r.json())
          .then((out) => { if (out && out.ok) { this.setState({ sending: false, sent: true }); ev.target.reset(); } else this.setState({ sending: false, sendErr: (out && out.error) || 'Could not send right now \u2014 please message me on WhatsApp.' }); })
          .catch(() => this.setState({ sending: false, sendErr: 'Could not send right now \u2014 please message me on WhatsApp.' }));
      }
    };
  }
}

export default class Home extends Component {
  static defaultProps = {"leadsUrl": ""};
  static title = "Vishal — Video Editor, Motion Designer & AI Content Creator";

  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{pageCss}</style>
      <div id="top" ref={v.rootRef} style={css("width:100%;background:#0A0A0A;color:#F5F5F7;font-family:'Rethink Sans',system-ui,sans-serif;font-size:17px;line-height:1.5;overflow-x:clip")}>
        <svg width="0" height="0" aria-hidden="true" style={css("position:absolute;width:0;height:0")}>
          <defs>
            <filter id="lq1" x="0" y="0" width="88" height="88" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feImage href="/media/lens-map.png" x="0" y="0" width="88" height="88" preserveAspectRatio="none" result="map" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="0.3" result="soft" />
              <feDisplacementMap in="soft" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G" result="bent" />
              <feColorMatrix in="bent" type="saturate" values="1.3" />
            </filter>
          </defs>
        </svg>
        {" "}
        <div ref={v.ringRef} className="c-ring" aria-hidden="true"><span ref={v.glowRef} className="c-glow" /></div>
        {" "}
        <div ref={v.dotRef} className="c-dot" aria-hidden="true" />
        {" "}
        {" "}
        <header style={css("position:sticky;top:16px;z-index:30;padding:0 16px;height:0")}>
          <nav aria-label="Main" className="rv-rise" style={css("max-width:1180px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:10px 10px 10px 22px;border-radius:999px;background:rgba(14,14,14,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(245,245,247,.1);box-shadow:0 10px 40px rgba(0,0,0,.45)")}>
            <a href="#top" style={css("font-weight:800;font-size:20px;letter-spacing:-.05em;text-decoration:none")}>
              VISHAL
              <span className="dim">.</span>
            </a>
            {" "}
            <div className="nav-links" style={css("display:flex;gap:28px;flex-wrap:wrap")}>
              <a className="navlink" href="#work">Work</a>
              {" "}
              <a className="navlink" href="#services">Services</a>
              {" "}
              <a className="navlink" href="#process">Process</a>
              {" "}
              <a className="navlink" href="#ai">AI Lab</a>
              {" "}
              <a className="navlink" href="#about">About</a>
            </div>
            {" "}
            <a className="pill pill-w nav-cta" href="#contact" style={css("min-height:40px;padding:0 18px;font-size:14px")}>Let's Collaborate</a>
            {" "}
            <button type="button" className="nav-burger" onClick={v.toggleMenu} aria-expanded={v.menuOpenStr} aria-label={v.menuLabel} style={css("display:none;cursor:pointer;width:44px;height:44px;border-radius:50%;border:1px solid rgba(245,245,247,.16);background:#111;color:#F5F5F7;align-items:center;justify-content:center")}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d={v.menuIcon} stroke="#F5F5F7" strokeWidth="1.6" fill="none" />
              </svg>
            </button>
          </nav>
        </header>
        {" "}
        <nav aria-label="Mobile menu" aria-hidden={v.menuHidden} style={css(v.menuStyle)}>
          <ol style={css("margin:0;padding:0;list-style:none")}>
            {(v.menuLinks || []).map((l, $index) => (
              <React.Fragment key={$index}>
                <li style={css(l.style)}>
                  <a href={l.href} onClick={v.closeMenu} tabIndex={v.menuTab} style={css("display:flex;align-items:baseline;gap:16px;padding:16px 0;text-decoration:none;color:#F5F5F7")} {...ext(l.href)}>
                    <span className="mono">{l.n}</span>
                    <span style={css("font-weight:600;font-size:40px;letter-spacing:-.05em;line-height:1")}>{l.label}</span>
                  </a>
                </li>
              </React.Fragment>
            ))}
          </ol>
          {" "}
          <div style={css("display:flex;flex-direction:column;gap:12px")}>
            <a className="pill pill-w" href="#contact" onClick={v.closeMenu} tabIndex={v.menuTab} style={css("width:100%")}>Let's Collaborate</a>
            {" "}
            <a className="pill pill-d" href="https://wa.me/918097963016?text=Hi%20Vishal%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project." tabIndex={v.menuTab} style={css("width:100%")} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
          </div>
        </nav>
        {" "}
        {" "}
        <section aria-label="Intro" style={css("position:relative;min-height:960px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:160px 24px 80px;overflow:hidden")}>
          <div ref={v.heroBgRef} aria-hidden="true" style={css("position:absolute;inset:-6% 0;background:#101010;background-image:radial-gradient(60% 50% at 50% 30%,rgba(245,245,247,.10),transparent 70%);will-change:transform")} />
          {" "}
          <div aria-hidden="true" style={css("position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,10,.2),rgba(10,10,10,.55) 60%,#0A0A0A)")} />
          {" "}
          <p className="mono" style={css("position:absolute;top:120px;right:32px;margin:0;text-align:right")}>[ Showreel loop · greyscale · muted ]</p>
          {" "}
          <div style={css("position:relative;max-width:1200px")}>
            <span className="eyebrow rv-rise">Video Editor · Motion Designer · AI Creator</span>
            {" "}
            <h1 className="rv-wipe" style={css("margin:32px 0 0;font-weight:700;font-size:clamp(60px,9.4vw,176px);line-height:.9;letter-spacing:-.055em")}>
              <span className="line"><span className="line-in">I turn ideas</span></span>
              <span className="line"><span className="line-in grad">into motion.</span></span>
            </h1>
            {" "}
            <p className="rv-rise d2" style={css("margin:36px auto 0;max-width:560px;font-size:clamp(17px,1.4vw,21px);line-height:1.55;color:rgba(245,245,247,.78)")}>
              Hey, I'm Vishal. I blend cinematic storytelling, motion design and AI to make visuals that stop the scroll — and stay with people.
            </p>
            {" "}
            <div className="rv-rise d3" style={css("display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:40px")}>
              <button className="pill pill-w" type="button" onClick={v.openReel}>
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="#0A0A0A" /></svg>
                Watch Showreel
              </button>
              {" "}
              <a className="pill pill-d" href="#work">View Recent Work</a>
            </div>
            {" "}
            <p className="tag rv-rise d4" style={css("margin:56px 0 0;display:flex;gap:18px;justify-content:center;flex-wrap:wrap")}>
              <span>50+ exhibition clients</span>
              <span aria-hidden="true">·</span>
              <span>15+ brands</span>
              <span aria-hidden="true">·</span>
              <span>7+ major events</span>
            </p>
          </div>
          {" "}
          <p className="tag" style={css("position:absolute;left:32px;bottom:32px;margin:0")}>Scroll</p>
          {" "}
          <p className="tag" style={css("position:absolute;right:32px;bottom:32px;margin:0;display:flex;align-items:center;gap:8px")}>
            <span className="live" aria-hidden="true" style={css("width:7px;height:7px;border-radius:50%;background:#3DDC84;display:inline-block")} />
            Open for projects
          </p>
        </section>
        {" "}
        {" "}
        <section ref={v.pinRef} aria-labelledby="feat-h" style={css("position:relative;height:calc(var(--vh,900px) * 1.9)")}>
          <div style={css("position:sticky;top:0;height:var(--vh,900px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:84px 24px 28px;text-align:center;overflow:hidden")}>
            <span className="eyebrow rv-rise">● The Creative Showreel · 2026</span>
            {" "}
            <h2 id="feat-h" className="rv-wipe" style={css("margin:20px 0 clamp(24px,4vh,48px);font-weight:600;font-size:clamp(44px,5.6vw,88px);line-height:.98;letter-spacing:-.045em")}>
              <span className="line">
                <span className="line-in">
                  Cut{" "}
                  <span className="dim">like this.</span>
                </span>
              </span>
            </h2>
            {" "}
            <div style={css("perspective:1800px;width:100%;display:flex;justify-content:center")}>
              <div ref={v.deviceRef} className="glass-card" style={css("width:min(1180px,92vw,calc((var(--vh,900px) - 330px) * 1.7778));padding:10px;border-radius:30px;text-align:left;transform-origin:50% 0;transform:translate3d(0,60px,0) rotateX(18deg) scale(.8);will-change:transform")}>
                <div style={css("display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 10px 12px")}>
                  <div style={css("display:flex;gap:6px")} aria-hidden="true">
                    <span style={css("width:9px;height:9px;border-radius:50%;background:#2A2A2A")} />
                    <span style={css("width:9px;height:9px;border-radius:50%;background:#2A2A2A")} />
                    <span style={css("width:9px;height:9px;border-radius:50%;background:#2A2A2A")} />
                  </div>
                  {" "}
                  <span className="mono" style={css("border:1px solid rgba(245,245,247,.1);border-radius:999px;padding:4px 14px")}>vishal_showreel_2026.mp4</span>
                  {" "}
                  <span className="mono">1080p · 60 FPS</span>
                </div>
                {" "}
                <button type="button" onClick={v.openReel} aria-label="Play the full showreel with sound" className="ph reel-btn" style={css("display:block;width:100%;aspect-ratio:16/9;border:none;border-radius:20px;cursor:pointer;padding:0;background:#F3EFE6")}>
                  <video ref={v.previewRef} src="/media/reel-preview.mp4" poster="/media/reel-poster.jpg" autoPlay="autoplay" muted="muted" loop="loop" playsInline="playsinline" preload="metadata" aria-hidden="true" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block")} />
                  {" "}
                  <span className="eyebrow" style={css("position:absolute;left:18px;bottom:18px;background:rgba(10,10,10,.72);backdrop-filter:blur(10px)")}>▶ Play with sound</span>
                </button>
                {" "}
                <div style={css("display:flex;align-items:center;gap:14px;padding:14px 10px 6px")} aria-hidden="true">
                  <span ref={v.tcRef} className="mono" style={css("color:#F5F5F7;min-width:64px")}>00:00</span>
                  {" "}
                  <div style={css("flex:1;height:2px;background:rgba(245,245,247,.12);position:relative")}>
                    <div ref={v.progRef} style={css("position:absolute;left:0;top:0;bottom:0;width:0;background:#F5F5F7")} />
                  </div>
                  {" "}
                  <span className="mono">00:50</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section aria-labelledby="trust-h" style={css("padding:40px 0 140px;text-align:center")}>
          <h2 id="trust-h" className="rv-rise" style={css("margin:0 0 36px;font-size:17px;font-weight:500;color:rgba(245,245,247,.78)")}>Created for 15+ brands & organisations</h2>
          {" "}
          <div aria-hidden="true" className="rv-rise d1" style={css("display:flex;flex-direction:column;gap:18px;font-weight:600;font-size:clamp(28px,3vw,46px);letter-spacing:-.03em;white-space:nowrap;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)")}>
            <div style={css("overflow:hidden")}>
              <div className="marquee" style={css("color:rgba(245,245,247,.5)")}>
                <span>Indian Oil</span>
                <span>·</span>
                <span>NTPC</span>
                <span>·</span>
                <span>POWERGRID</span>
                <span>·</span>
                <span>Ministry of Power</span>
                <span>·</span>
                <span>Indian Railways</span>
                <span>·</span>
                <span>Engineers India Ltd</span>
                <span>·</span>
                <span>Nokia 5G</span>
                <span>·</span>
                <span>Naukri.com</span>
                <span>·</span>
                {" "}
                <span>Indian Oil</span>
                <span>·</span>
                <span>NTPC</span>
                <span>·</span>
                <span>POWERGRID</span>
                <span>·</span>
                <span>Ministry of Power</span>
                <span>·</span>
                <span>Indian Railways</span>
                <span>·</span>
                <span>Engineers India Ltd</span>
                <span>·</span>
                <span>Nokia 5G</span>
                <span>·</span>
                <span>Naukri.com</span>
                <span>·</span>
              </div>
            </div>
            {" "}
            <div style={css("overflow:hidden")}>
              <div className="marquee rev" style={css("color:rgba(245,245,247,.34)")}>
                <span>IGL</span>
                <span>·</span>
                <span>ESIC</span>
                <span>·</span>
                <span>NBCC</span>
                <span>·</span>
                <span>BSNL</span>
                <span>·</span>
                <span>GNIDA</span>
                <span>·</span>
                <span>Paradip Port Authority</span>
                <span>·</span>
                <span>SocialBuzz Technologies</span>
                <span>·</span>
                {" "}
                <span>IGL</span>
                <span>·</span>
                <span>ESIC</span>
                <span>·</span>
                <span>NBCC</span>
                <span>·</span>
                <span>BSNL</span>
                <span>·</span>
                <span>GNIDA</span>
                <span>·</span>
                <span>Paradip Port Authority</span>
                <span>·</span>
                <span>SocialBuzz Technologies</span>
                <span>·</span>
              </div>
            </div>
          </div>
          {" "}
          <p style={css("position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)")}>
            Brands: Indian Oil, NTPC, POWERGRID, Ministry of Power, Indian Railways, Engineers India Limited, Nokia 5G Event, Naukri.com, IGL, ESIC, NBCC, BSNL, GNIDA, Paradip Port Authority, SocialBuzz Technologies — through agency and freelance work.
          </p>
        </section>
        {" "}
        {" "}
        <section id="services" aria-labelledby="svc-h" style={css("max-width:1180px;margin:0 auto;padding:40px 24px 160px")}>
          <h2 id="svc-h" ref={v.revealRef} style={css("margin:0;font-weight:600;font-size:clamp(40px,5.4vw,80px);line-height:1.02;letter-spacing:-.045em")}>
            <span className="rv">Cinematic</span>
            {" "}
            <span className="rv">editing,</span>
            <br />
            <span className="rv">AI-powered</span>
            {" "}
            <span className="rv">where</span>
            {" "}
            <span className="rv">it</span>
            {" "}
            <span className="rv">counts,</span>
            <br />
            <span className="rv">crafted</span>
            {" "}
            <span className="rv">where</span>
            {" "}
            <span className="rv">it</span>
            {" "}
            <span className="rv">matters.</span>
          </h2>
          {" "}
          <div style={css("display:flex;justify-content:flex-end;margin-top:48px")}>
            <div className="rv-rise" style={css("max-width:380px")}>
              <p style={css("margin:0 0 20px;color:rgba(245,245,247,.78)")}>
                From the shoot to the final export — editing, motion and AI under one roof, so nothing gets lost between hand-offs.
              </p>
              {" "}
              <div style={css("display:flex;gap:24px")}>
                <a className="arrowlink" href="#contact">
                  Start a project{" "}
                  <span aria-hidden="true">→</span>
                </a>
                <a className="arrowlink" href="#work" style={css("color:rgba(245,245,247,.62)")}>
                  See the work{" "}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="panel rv-tilt" style={css("margin-top:72px;overflow:hidden")}>
            <div className="rv-stagger" ref={v.cellsRef} style={css("display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))")}>
              {(v.services || []).map((s, $index) => (
                <React.Fragment key={$index}>
                  <a className="cell" href={s.href} style={css("display:flex;flex-direction:column;justify-content:space-between;min-height:250px;padding:28px;text-decoration:none;border-right:1px solid rgba(245,245,247,.07);border-bottom:1px solid rgba(245,245,247,.07)")} {...ext(s.href)}>
                    <div style={css("display:flex;justify-content:space-between;align-items:center")}>
                      <span className="tag">{s.tag}</span>
                      {" "}
                      <span className="cell-ic" aria-hidden="true" style={css("width:32px;height:32px;border-radius:50%;border:1px solid rgba(245,245,247,.16);display:flex;align-items:center;justify-content:center;font-size:14px")}>↗</span>
                    </div>
                    {" "}
                    <div>
                      <p style={css("margin:0 0 6px;font-weight:600;font-size:22px;letter-spacing:-.02em")}>{s.title}</p>
                      {" "}
                      <p style={css("margin:0;font-size:15px;color:rgba(245,245,247,.62)")}>{s.line}</p>
                    </div>
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section id="work" aria-labelledby="work-h" style={css("max-width:1180px;margin:0 auto;padding:0 24px 40px")}>
          <div style={css("display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:16px")}>
            <div>
              <p className="tag rv-rise" style={css("margin:0 0 16px")}>● Selected work</p>
              {" "}
              <h2 id="work-h" className="rv-wipe" style={css("margin:0;font-weight:600;font-size:clamp(48px,6.6vw,96px);line-height:.98;letter-spacing:-.045em")}>
                <span className="line"><span className="line-in">From idea to frame.</span></span>
                <span className="line"><span className="line-in dim">Work that speaks.</span></span>
              </h2>
            </div>
            {" "}
            <a className="arrowlink rv-rise" href="/work">
              See all{" "}
              <span aria-hidden="true">→</span>
            </a>
          </div>
          {" "}
          <div style={css("margin-top:40px;padding-bottom:calc(var(--vh,900px) * .22)")}>
            {(v.work || []).map((w, $index) => (
              <React.Fragment key={$index}>
                <div ref={w.pinRef} aria-hidden="true" style={css("height:0")} />
                {" "}
                <a ref={w.cardRef} className="work glass-card" href="/work" onClick={w.open} aria-label={w.aria} style={css("position:sticky;top:96px;background:linear-gradient(180deg,#171717 0%,#0E0E0E 100%);margin:0 auto 40px;display:block;width:min(100%,calc((var(--vh,900px) - 230px) * 1.86));text-decoration:none;overflow:hidden;padding:10px;border-radius:30px;transform-origin:50% 0;transform:perspective(1800px) translate3d(0,60px,0) rotateX(18deg) scale(.8);will-change:transform")}>
                  <div style={css("overflow:hidden;border-radius:20px")}>
                    <div className="ph" style={css("aspect-ratio:16/8.2;border-radius:20px")}>
                      {w.hasVideo ? (
                        <>
                          <video ref={w.vref} src={w.preview} poster={w.poster} autoPlay="autoplay" muted="muted" loop="loop" playsInline="playsinline" preload="metadata" aria-hidden="true" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#FFFFFF")} />
                          {" "}
                          <span className="eyebrow" style={css("position:absolute;left:18px;bottom:18px;background:rgba(10,10,10,.72);backdrop-filter:blur(10px)")}>▶ Play with sound</span>
                        </>
                      ) : null}
                      {" "}
                      {w.noVideo ? (
                        <>
                          <span className="ph-label">[ {w.ratio} thumbnail · muted hover preview ]</span>
                        </>
                      ) : null}
                      {" "}
                      <span className="eyebrow" style={css("position:absolute;top:20px;right:20px;background:rgba(10,10,10,.6)")}>{w.badge}</span>
                    </div>
                  </div>
                  {" "}
                  <div style={css("display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;padding:22px 18px 14px")}>
                    <div>
                      <p style={css("margin:0;font-weight:600;font-size:26px;letter-spacing:-.025em")}>{w.title}</p>
                      {" "}
                      <p style={css("margin:4px 0 0;font-size:15px;color:rgba(245,245,247,.62)")}>{w.meta}</p>
                    </div>
                    {" "}
                    <div style={css("display:flex;gap:8px;flex-wrap:wrap")}>
                      {(w.tags || []).map((t, $index) => (
                        <React.Fragment key={$index}>
                          <span style={css("border:1px solid rgba(245,245,247,.14);border-radius:999px;padding:6px 14px;font-size:13px;color:rgba(245,245,247,.78)")}>{t}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </a>
              </React.Fragment>
            ))}
          </div>
        </section>
        {" "}
        {" "}
        <section aria-labelledby="ev-h" style={css("padding:0 0 160px")}>
          <div style={css("max-width:1180px;margin:0 auto;padding:0 24px 24px;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap")}>
            <div>
              <p className="tag rv-rise" style={css("margin:0 0 16px")}>● On the ground</p>
              {" "}
              <h2 id="ev-h" className="rv-wipe" style={css("margin:0;font-weight:600;font-size:clamp(48px,6.6vw,96px);line-height:.98;letter-spacing:-.045em")}>
                <span className="line"><span className="line-in">Behind the lens.</span></span>
                <span className="line"><span className="line-in dim">Beyond the ordinary.</span></span>
              </h2>
            </div>
            {" "}
            <div className="rv-rise d2" style={css("display:flex;gap:10px")}>
              <button className="arrow" type="button" aria-label="Previous events" onMouseEnter={v.rollBack} onMouseLeave={v.stopRoll} onClick={v.stepBack} style={css("cursor:pointer;width:60px;height:60px;border-radius:50%;border:1px solid rgba(245,245,247,.16);background:#111;color:#F5F5F7;display:flex;align-items:center;justify-content:center")}>
                <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M14 4l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" fill="none" />
                </svg>
              </button>
              {" "}
              <button className="arrow" type="button" aria-label="Next events" onMouseEnter={v.rollNext} onMouseLeave={v.stopRoll} onClick={v.stepNext} style={css("cursor:pointer;width:60px;height:60px;border-radius:50%;border:1px solid rgba(245,245,247,.16);background:#111;color:#F5F5F7;display:flex;align-items:center;justify-content:center")}>
                <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M8 4l7 7-7 7" stroke="currentColor" strokeWidth="1.6" fill="none" />
                </svg>
              </button>
            </div>
          </div>
          {" "}
          <div role="region" aria-label="Events and exhibitions" className="rv-rise" onMouseEnter={v.stopRoll} style={css("overflow:hidden;padding:24px 0 8px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 6%,#000 94%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 6%,#000 94%,transparent 100%)")}>
            <ul ref={v.trackRef} style={css("display:flex;gap:20px;margin:0;padding:0 0 0 max(24px,calc((100% - 1132px) / 2));list-style:none;width:max-content;will-change:transform")}>
              {(v.loopEvents || []).map((e, $index) => (
                <React.Fragment key={$index}>
                  <li className="ev-card panel" aria-hidden={e.dup} style={css("flex:0 0 360px;width:360px;padding:10px;border-radius:20px")}>
                    <div className="ph" style={css("aspect-ratio:4/5;border-radius:14px")}>
                      {e.img ? (
                        <>
                          <img src={e.img} alt={e.alt} loading="lazy" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block")} />
                        </>
                      ) : null}
                      {" "}
                      <span className="eyebrow" style={css("position:absolute;top:16px;left:16px;background:rgba(10,10,10,.6)")}>{e.n}</span>
                      {" "}
                      {e.noImg ? (
                        <>
                          <span className="ph-label">[ Event photo / highlight ]</span>
                        </>
                      ) : null}
                    </div>
                    {" "}
                    <p style={css("margin:16px 8px 2px;font-weight:600;font-size:21px;letter-spacing:-.02em")}>{e.name}</p>
                    {" "}
                    <p style={css("margin:0 8px 8px;font-size:14px;color:rgba(245,245,247,.62)")}>[Your role — shoot, edit, activation]</p>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>
        </section>
        {" "}
        {" "}
        <section id="process" ref={v.procRef} aria-labelledby="proc-h" style={css("max-width:1280px;margin:0 auto;padding:calc(var(--vh,900px) * .1) clamp(20px,4.6vw,64px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:6vw")}>
          <div>
            <div style={css("position:sticky;top:calc(var(--vh,900px) * .16)")}>
              <p className="tag" style={css(v.procEyebrow)}>● How I work</p>
              {" "}
              <h2 id="proc-h" style={css("margin:0;font-weight:600;font-size:clamp(38px,4.3vw,66px);line-height:.98;letter-spacing:-.045em")}>
                <span className="line">
                  <span className="line-in" style={css(v.procLine1)}>From brief to final export,</span>
                </span>
                {" "}
                <span className="line">
                  <span className="line-in grad" style={css(v.procLine2)}>in five clear steps.</span>
                </span>
              </h2>
              {" "}
              <div aria-hidden="true" style={css("height:1em;margin-top:calc(var(--vh,900px) * .06);overflow:hidden;font-size:clamp(110px,13vw,210px);font-weight:700;line-height:1;letter-spacing:-.07em")}>
                <div style={css(v.reelStyle)}>
                  <span className="reel-d">01</span>
                  <span className="reel-d">02</span>
                  <span className="reel-d">03</span>
                  <span className="reel-d">04</span>
                  <span className="reel-d">05</span>
                </div>
              </div>
              {" "}
              <div aria-hidden="true" style={css("width:240px;height:2px;margin-top:calc(var(--vh,900px) * .04);border-radius:2px;overflow:hidden;background:rgba(255,255,255,.09)")}><i style={css(v.stepBar)} /></div>
            </div>
          </div>
          {" "}
          <ol style={css("margin:0;padding:calc(var(--vh,900px) * .18) 0 calc(var(--vh,900px) * .16);list-style:none;display:grid;gap:16px")}>
            {(v.steps || []).map((st, $index) => (
              <React.Fragment key={$index}>
                <li ref={st.ref} className="glass-card" style={css(st.style)}>
                  <span style={css("font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(245,245,247,.42)")}>{st.tag}</span>
                  {" "}
                  <h3 style={css("margin:14px 0 16px;font-weight:600;font-size:clamp(26px,2.4vw,36px);line-height:1.08;letter-spacing:-.035em")}>{st.title}</h3>
                  {" "}
                  <p style={css("margin:0;color:rgba(245,245,247,.66);font-size:17px;line-height:1.6")}>{st.body}</p>
                </li>
              </React.Fragment>
            ))}
          </ol>
        </section>
        {" "}
        {" "}
        <section id="ai" aria-labelledby="ai-h" style={css("max-width:1180px;margin:0 auto;padding:0 24px 160px")}>
          <div className="panel rv-scale" style={css("padding:clamp(28px,5vw,72px);border-radius:32px;text-align:center;background:radial-gradient(70% 60% at 50% 0%,rgba(245,245,247,.08),transparent 70%),rgba(245,245,247,.02)")}>
            <span className="eyebrow rv-rise">AI Lab · Beyond imagination</span>
            {" "}
            <h2 id="ai-h" className="rv-wipe" style={css("margin:24px 0 20px;font-weight:600;font-size:clamp(44px,5.6vw,84px);line-height:1;letter-spacing:-.045em")}>
              <span className="line"><span className="line-in">Real creativity.</span></span>
              <span className="line">
                <span className="line-in grad">Infinite possibilities.</span>
              </span>
            </h2>
            {" "}
            <p className="rv-rise d2" style={css("margin:0 auto 56px;max-width:560px;color:rgba(245,245,247,.72)")}>
              Where human taste meets generative AI — stories and visuals beyond the limits of a traditional shoot.
            </p>
            {" "}
            <div className="rv-stagger" style={css("display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px;text-align:left")}>
              <button type="button" className="ph reel-btn" onClick={v.openStoryboard} aria-label="View the Fang storyboard full size" style={css("display:block;width:100%;aspect-ratio:9/14;border-radius:18px;border:1px solid rgba(245,245,247,.08);padding:0;cursor:pointer;text-align:left;font-family:inherit;color:#F5F5F7")}>
                <img src="/media/fang-storyboard.jpg" alt="Eighteen-panel storyboard for the Fang esports mascot teaser, from the intro glow to the end card" loading="lazy" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0;display:block")} />
                {" "}
                <span aria-hidden="true" style={css("position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(180deg,rgba(10,10,10,0),rgba(10,10,10,.82))")} />
                {" "}
                <span className="eyebrow" style={css("position:absolute;top:14px;left:14px;background:rgba(10,10,10,.7)")}>01 · Imagine</span>
                {" "}
                <span style={css("position:absolute;left:14px;right:14px;bottom:14px;display:flex;flex-direction:column;gap:6px;align-items:flex-start")}>
                  <span style={css("font-weight:600;font-size:20px;letter-spacing:-.02em")}>The storyboard</span>
                  {" "}
                  <span style={css("font-size:13px;line-height:1.45;color:rgba(245,245,247,.78)")}>18 shots planned before a single frame was generated.</span>
                  {" "}
                  <span className="eyebrow" style={css("margin-top:4px;background:rgba(10,10,10,.72);backdrop-filter:blur(10px)")}>⤢ View full storyboard</span>
                </span>
              </button>
              {" "}
              <button type="button" className="ph reel-btn" onClick={v.openCharacter} aria-label="View the Fang character art full size" style={css("display:block;width:100%;aspect-ratio:9/14;border-radius:18px;border:1px solid rgba(245,245,247,.08);padding:0;cursor:pointer;text-align:left;font-family:inherit;color:#F5F5F7")}>
                <img src="/media/fang-character.jpg" alt="Fang, a lynx mascot in a black hoodie and gold headphones, holding a game controller under a golden spotlight" loading="lazy" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block")} />
                {" "}
                <span aria-hidden="true" style={css("position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(180deg,rgba(10,10,10,0),rgba(10,10,10,.82))")} />
                {" "}
                <span className="eyebrow" style={css("position:absolute;top:14px;left:14px;background:rgba(10,10,10,.7)")}>02 · Generate</span>
                {" "}
                <span style={css("position:absolute;left:14px;right:14px;bottom:14px;display:flex;flex-direction:column;gap:6px;align-items:flex-start")}>
                  <span style={css("font-weight:600;font-size:20px;letter-spacing:-.02em")}>The character</span>
                  {" "}
                  <span style={css("font-size:13px;line-height:1.45;color:rgba(245,245,247,.78)")}>
                    Fang, generated with AI: one look, kept consistent in every shot.
                  </span>
                  {" "}
                  <span className="eyebrow" style={css("margin-top:4px;background:rgba(10,10,10,.72);backdrop-filter:blur(10px)")}>⤢ View full image</span>
                </span>
              </button>
              {" "}
              <button type="button" className="ph reel-btn" onClick={v.openMascot} aria-label="Play Esports Mascot Teaser with sound" style={css("display:block;width:100%;aspect-ratio:9/14;border-radius:18px;border:1px solid rgba(245,245,247,.08);padding:0;cursor:pointer;text-align:left;font-family:inherit;color:#F5F5F7")}>
                <video ref={v.mascotRef} src="/media/mascot-preview.mp4" poster="/media/mascot-poster.jpg" autoPlay="autoplay" muted="muted" loop="loop" playsInline="playsinline" preload="metadata" aria-hidden="true" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block")} />
                {" "}
                <span aria-hidden="true" style={css("position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(180deg,rgba(10,10,10,0),rgba(10,10,10,.82))")} />
                {" "}
                <span className="eyebrow" style={css("position:absolute;top:14px;left:14px;background:rgba(10,10,10,.7)")}>03 · Animate</span>
                {" "}
                <span style={css("position:absolute;left:14px;right:14px;bottom:14px;display:flex;flex-direction:column;gap:6px;align-items:flex-start")}>
                  <span style={css("font-weight:600;font-size:20px;letter-spacing:-.02em")}>Esports Mascot Teaser</span>
                  {" "}
                  <span style={css("font-size:13px;line-height:1.45;color:rgba(245,245,247,.78)")}>The storyboard, brought to life and cut to music.</span>
                  {" "}
                  <span className="eyebrow" style={css("margin-top:4px;background:rgba(10,10,10,.72);backdrop-filter:blur(10px)")}>▶ Watch with sound</span>
                </span>
              </button>
            </div>
            {" "}
            <p className="rv-rise" style={css("margin:56px 0 0;font-weight:600;font-size:clamp(22px,2.2vw,32px);letter-spacing:-.025em")}>
              From imagination to generation.{" "}
              <span className="dim">From generation to motion.</span>
            </p>
          </div>
        </section>
        {" "}
        {" "}
        <section aria-label="In numbers" style={css("max-width:1180px;margin:0 auto;padding:0 24px 160px")}>
          <div className="panel rv-tilt" style={css("overflow:hidden")}>
            <div className="rv-stagger" style={css("display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))")}>
              <div style={css("padding:36px 32px;border-right:1px solid rgba(245,245,247,.07)")}>
                <p style={css("margin:0;font-weight:600;font-size:56px;line-height:1;letter-spacing:-.04em")}>{v.c50}+</p>
                <p className="tag" style={css("margin:18px 0 8px;color:#F5F5F7")}>Exhibition clients</p>
                <p style={css("margin:0;font-size:14px;color:rgba(245,245,247,.62)")}>Stalls, launches and activations, shot and cut.</p>
              </div>
              {" "}
              <div style={css("padding:36px 32px;border-right:1px solid rgba(245,245,247,.07)")}>
                <p style={css("margin:0;font-weight:600;font-size:56px;line-height:1;letter-spacing:-.04em")}>{v.c15}+</p>
                <p className="tag" style={css("margin:18px 0 8px;color:#F5F5F7")}>Brands & organisations</p>
                <p style={css("margin:0;font-size:14px;color:rgba(245,245,247,.62)")}>From PSUs to tech, through agency & freelance work.</p>
              </div>
              {" "}
              <div style={css("padding:36px 32px")}>
                <p style={css("margin:0;font-weight:600;font-size:56px;line-height:1;letter-spacing:-.04em")}>{v.c7}+</p>
                <p className="tag" style={css("margin:18px 0 8px;color:#F5F5F7")}>Major industry events</p>
                <p style={css("margin:0;font-size:14px;color:rgba(245,245,247,.62)")}>
                  IITF, India Energy Week, Global Maritime India Summit and more.
                </p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section id="about" aria-labelledby="about-h" style={css("max-width:1180px;margin:0 auto;padding:0 24px 160px;display:flex;gap:20px;flex-wrap:wrap")}>
          <div style={css("flex:999 1 560px;min-width:0")}>
            <h2 id="about-h" className="rv-wipe" style={css("margin:0 0 40px;font-weight:600;font-size:clamp(44px,5.6vw,84px);line-height:1;letter-spacing:-.045em")}>
              <span className="line"><span className="line-in">More than</span></span>
              <span className="line">
                <span className="line-in">
                  <span className="dim">an</span>
                  {" "}editor.
                </span>
              </span>
            </h2>
            {" "}
            <p className="rv-rise" style={css("margin:0 0 20px;max-width:600px;color:rgba(245,245,247,.78);font-size:19px")}>
              I'm Vishal — a Mumbai-based video editor, motion designer and AI content creator with 4 years in the craft. I started on the ground at events and exhibitions, and went from events to editing. Since then I've delivered work for 50+ exhibition clients, across corporate films, activations, UGC and generative AI.
            </p>
            {" "}
            <p className="tag rv-rise d1" style={css("margin:0 0 40px;display:flex;gap:10px;flex-wrap:wrap")}>
              <span className="eyebrow">4 years</span>
              <span className="eyebrow">Mumbai, India</span>
              <span className="eyebrow">English · Hindi · Marathi</span>
            </p>
            {" "}
            <div className="rv-stagger" style={css("display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px")}>
              <div className="panel" style={css("padding:26px;border-radius:20px")}>
                <p className="tag" style={css("margin:0 0 28px")}>01</p>
                <p style={css("margin:0 0 8px;font-weight:600;font-size:22px;letter-spacing:-.02em;line-height:1.15")}>
                  Concept to export.
                  <br />
                  One person.
                </p>
                <p style={css("margin:0;font-size:15px;color:rgba(245,245,247,.62)")}>Shooting, editing, animation and delivery — no hand-offs.</p>
              </div>
              {" "}
              <div className="panel" style={css("padding:26px;border-radius:20px")}>
                <p className="tag" style={css("margin:0 0 28px")}>02</p>
                <p style={css("margin:0 0 8px;font-weight:600;font-size:22px;letter-spacing:-.02em;line-height:1.15")}>
                  Real industry
                  <br />
                  experience.
                </p>
                <p style={css("margin:0;font-size:15px;color:rgba(245,245,247,.62)")}>
                  Exhibitions, summits and corporate productions on the ground.
                </p>
              </div>
              {" "}
              <div className="panel" style={css("padding:26px;border-radius:20px")}>
                <p className="tag" style={css("margin:0 0 28px")}>03</p>
                <p style={css("margin:0 0 8px;font-weight:600;font-size:22px;letter-spacing:-.02em;line-height:1.15")}>
                  Camera craft
                  <br />
                  meets AI.
                </p>
                <p style={css("margin:0;font-size:15px;color:rgba(245,245,247,.62)")}>Practical production plus generative workflows.</p>
              </div>
              {" "}
              <div className="panel" style={css("padding:26px;border-radius:20px")}>
                <p className="tag" style={css("margin:0 0 28px")}>04</p>
                <p style={css("margin:0 0 8px;font-weight:600;font-size:22px;letter-spacing:-.02em;line-height:1.15")}>
                  15 seconds
                  <br />
                  to 15 minutes.
                </p>
                <p style={css("margin:0;font-size:15px;color:rgba(245,245,247,.62)")}>Reels, brand films, aftermovies, long-form.</p>
              </div>
            </div>
            {" "}
            <div className="rv-rise" style={css("margin-top:36px;display:flex;flex-direction:column;gap:12px")}>
              <p className="tag" style={css("margin:0;display:flex;gap:12px;flex-wrap:wrap")}>
                <span style={css("color:#F5F5F7;min-width:72px")}>Editing</span>
                <span>Premiere Pro</span>
                <span>·</span>
                <span>After Effects</span>
                <span>·</span>
                <span>DaVinci Resolve</span>
                <span>·</span>
                <span>CapCut</span>
              </p>
              {" "}
              <p className="tag" style={css("margin:0;display:flex;gap:12px;flex-wrap:wrap")}>
                <span style={css("color:#F5F5F7;min-width:72px")}>AI</span>
                <span>Claude</span>
                <span>·</span>
                <span>ChatGPT</span>
                <span>·</span>
                <span>Gemini</span>
                <span>·</span>
                <span>Google Flow</span>
                <span>·</span>
                <span>Higgsfield</span>
                <span>·</span>
                <span>Grok</span>
              </p>
            </div>
          </div>
          {" "}
          <button type="button" onClick={v.openAboutV} aria-label="Watch Vishal's portfolio film with sound" className="ph panel rv-scale reel-btn" style={css("flex:0 1 400px;align-self:flex-start;width:100%;max-width:440px;aspect-ratio:9/16;border-radius:24px;padding:0;cursor:pointer;text-align:left;font-family:inherit;color:#F5F5F7;overflow:hidden;background:#111")}>
            <video ref={v.aboutReelRef} src="/media/about-vertical-preview.mp4" poster="/media/about-vertical-poster.jpg" autoPlay="autoplay" muted="muted" loop="loop" playsInline="playsinline" preload="metadata" aria-hidden="true" style={css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block")} />
            {" "}
            <span aria-hidden="true" style={css("position:absolute;left:0;right:0;bottom:0;height:22%;background:linear-gradient(180deg,rgba(10,10,10,0),rgba(10,10,10,.85))")} />
            {" "}
            <span className="eyebrow" style={css("position:absolute;top:18px;left:18px;background:rgba(10,10,10,.6)")}>
              <span className="live" aria-hidden="true" style={css("width:7px;height:7px;border-radius:50%;background:#FF4D4D;display:inline-block")} />
              REC
            </span>
            {" "}
            <span style={css("position:absolute;left:18px;right:18px;bottom:18px;display:flex;justify-content:space-between;align-items:center;gap:12px")}>
              <span className="tag" style={css("color:#F5F5F7")}>Vishal · Mumbai</span>
              {" "}
              <span className="eyebrow" style={css("background:rgba(10,10,10,.72);backdrop-filter:blur(10px)")}>▶ Watch with sound</span>
            </span>
          </button>
        </section>
        {" "}
        {" "}
        <section id="contact" aria-labelledby="contact-h" style={css("position:relative;padding:80px 24px 120px;text-align:center;overflow:hidden")}>
          <div aria-hidden="true" style={css("position:absolute;inset:0;background:radial-gradient(50% 40% at 50% 20%,rgba(245,245,247,.08),transparent 70%)")} />
          {" "}
          <div style={css("position:relative;max-width:1180px;margin:0 auto")}>
            <h2 id="contact-h" className="rv-wipe" style={css("margin:0;font-weight:700;font-size:clamp(52px,7.4vw,112px);line-height:.95;letter-spacing:-.05em")}>
              <span className="line"><span className="line-in">Have an idea?</span></span>
              <span className="line"><span className="line-in grad">Let's make it move.</span></span>
            </h2>
            {" "}
            <p className="rv-rise d2" style={css("margin:32px auto 0;max-width:520px;color:rgba(245,245,247,.78);font-size:19px")}>
              Brand film, motion graphics, an AI campaign or your next production — let's build something worth watching.
            </p>
            {" "}
            <div className="rv-rise d3" style={css("display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:40px")}>
              <a className="pill pill-w" href="#brief">Start a Project</a>
              {" "}
              <a className="pill pill-d" href="https://wa.me/918097963016?text=Hi%20Vishal%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
            </div>
            {" "}
            <p className="eyebrow rv-rise d4" style={css("margin:28px 0 0")}>Available for freelance & agency collaborations</p>
            {" "}
            <form id="brief" onSubmit={v.submit} noValidate="novalidate" aria-label="Project enquiry" className="panel rv-tilt" style={css("margin:96px auto 0;max-width:880px;padding:clamp(24px,4vw,48px);text-align:left;display:flex;flex-direction:column;gap:26px")}>
              <p style={css("margin:0;font-weight:600;font-size:28px;letter-spacing:-.03em")}>Or tell me about the project.</p>
              {" "}
              {v.sent ? (
                <>
                  <div role="status" style={css("border:1px solid rgba(245,245,247,.3);border-radius:14px;padding:22px")}>
                    <p style={css("margin:0 0 4px;font-weight:600;font-size:20px")}>That's a wrap — message received.</p>
                    {" "}
                    <p style={css("margin:0;color:rgba(245,245,247,.62)")}>I'll reply within a day. Faster? Ping me on WhatsApp.</p>
                  </div>
                </>
              ) : null}
              {" "}
              <div style={css("display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px")}>
                <div style={css("display:flex;flex-direction:column;gap:8px")}>
                  <label htmlFor="f-name" className="tag" style={css("color:#F5F5F7")}>Full name *</label>
                  {" "}
                  <input id="f-name" name="name" autoComplete="name" aria-invalid={v.nameInvalid} aria-describedby="e-name" style={css("background:#0E0E0E;border:1px solid rgba(245,245,247,.12);border-radius:12px;color:#F5F5F7;padding:14px 16px;font-size:16px;min-height:48px")} />
                  {" "}
                  {v.errName ? (
                    <>
                      <p id="e-name" style={css("margin:0;color:#FF8A7A;font-size:14px")}>{v.errName}</p>
                    </>
                  ) : null}
                </div>
                {" "}
                <div style={css("display:flex;flex-direction:column;gap:8px")}>
                  <label htmlFor="f-email" className="tag" style={css("color:#F5F5F7")}>Email *</label>
                  {" "}
                  <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={v.emailInvalid} aria-describedby="e-email" style={css("background:#0E0E0E;border:1px solid rgba(245,245,247,.12);border-radius:12px;color:#F5F5F7;padding:14px 16px;font-size:16px;min-height:48px")} />
                  {" "}
                  {v.errEmail ? (
                    <>
                      <p id="e-email" style={css("margin:0;color:#FF8A7A;font-size:14px")}>{v.errEmail}</p>
                    </>
                  ) : null}
                </div>
              </div>
              {" "}
              <fieldset style={css("border:none;margin:0;padding:0")}>
                <legend className="tag" style={css("color:#F5F5F7;margin-bottom:12px")}>What are we making? *</legend>
                {" "}
                <div style={css("display:flex;flex-wrap:wrap;gap:8px")}>
                  {(v.types || []).map((t, $index) => (
                    <React.Fragment key={$index}>
                      <button type="button" onClick={t.pick} aria-pressed={t.pressed} style={css(t.style)}>{t.label}</button>
                    </React.Fragment>
                  ))}
                </div>
                {" "}
                {v.errType ? (
                  <>
                    <p style={css("margin:10px 0 0;color:#FF8A7A;font-size:14px")}>{v.errType}</p>
                  </>
                ) : null}
              </fieldset>
              {" "}
              <div style={css("display:flex;flex-direction:column;gap:8px")}>
                <label htmlFor="f-msg" className="tag" style={css("color:#F5F5F7")}>Tell me about it *</label>
                {" "}
                <textarea id="f-msg" name="message" rows="4" aria-invalid={v.msgInvalid} aria-describedby="e-msg" placeholder="Idea, references, where it'll be published…" style={css("background:#0E0E0E;border:1px solid rgba(245,245,247,.12);border-radius:12px;color:#F5F5F7;padding:14px 16px;font-size:16px;resize:vertical")} />
                {" "}
                {v.errMsg ? (
                  <>
                    <p id="e-msg" style={css("margin:0;color:#FF8A7A;font-size:14px")}>{v.errMsg}</p>
                  </>
                ) : null}
              </div>
              {" "}
              <div style={css("display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:20px")}>
                <div style={css("display:flex;flex-direction:column;gap:8px")}>
                  <label htmlFor="f-co" className="tag">Company / brand</label>
                  {" "}
                  <input id="f-co" name="company" autoComplete="organization" style={css("background:#0E0E0E;border:1px solid rgba(245,245,247,.12);border-radius:12px;color:#F5F5F7;padding:14px 16px;font-size:16px;min-height:48px")} />
                </div>
                {" "}
                <div style={css("display:flex;flex-direction:column;gap:8px")}>
                  <label htmlFor="f-budget" className="tag">Budget (optional)</label>
                  {" "}
                  <select id="f-budget" name="budget" style={css("background:#0E0E0E;border:1px solid rgba(245,245,247,.12);border-radius:12px;color:#F5F5F7;padding:14px 16px;font-size:16px;min-height:48px")}>
                    <option value="">Not sure yet</option>
                    <option>Under ₹25k</option>
                    <option>₹25k – ₹75k</option>
                    <option>₹75k – ₹2L</option>
                    <option>₹2L+</option>
                  </select>
                </div>
                {" "}
                <div style={css("display:flex;flex-direction:column;gap:8px")}>
                  <label htmlFor="f-time" className="tag">Timeline (optional)</label>
                  {" "}
                  <select id="f-time" name="timeline" style={css("background:#0E0E0E;border:1px solid rgba(245,245,247,.12);border-radius:12px;color:#F5F5F7;padding:14px 16px;font-size:16px;min-height:48px")}>
                    <option value="">Flexible</option>
                    <option>This week</option>
                    <option>2–4 weeks</option>
                    <option>1–3 months</option>
                  </select>
                </div>
              </div>
              {" "}
              <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={css("position:absolute;left:-9999px;width:1px;height:1px;opacity:0")} />
              {" "}
              {v.sendErr ? (
                <>
                  <p role="alert" style={css("margin:0;color:#FF8A7A;font-size:14px")}>{v.sendErr}</p>
                </>
              ) : null}
              {" "}
              <button className="pill pill-w" type="submit" disabled={v.sending} style={css("align-self:flex-start")}>{v.sendLabel}</button>
            </form>
          </div>
        </section>
        {" "}
        {" "}
        <footer style={css("border-top:1px solid rgba(245,245,247,.08)")}>
          <div className="rv-rise" style={css("max-width:1180px;margin:0 auto;padding:72px 24px 32px")}>
            <div style={css("display:flex;justify-content:space-between;gap:48px;flex-wrap:wrap")}>
              <div style={css("flex:1 1 300px;max-width:360px")}>
                <p style={css("margin:0 0 12px;font-weight:800;font-size:28px;letter-spacing:-.05em")}>
                  VISHAL
                  <span className="dim">.</span>
                </p>
                {" "}
                <p style={css("margin:0 0 24px;color:rgba(245,245,247,.62);font-size:15px")}>Creating experiences. One frame at a time.</p>
                {" "}
                <div style={css("display:flex;gap:10px")}>
                  <a href="#contact" aria-label="Instagram (add link)" style={css("width:40px;height:40px;border-radius:50%;border:1px solid rgba(245,245,247,.14);display:flex;align-items:center;justify-content:center")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                    </svg>
                  </a>
                  {" "}
                  <a href="#contact" aria-label="LinkedIn (add link)" style={css("width:40px;height:40px;border-radius:50%;border:1px solid rgba(245,245,247,.14);display:flex;align-items:center;justify-content:center")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4" />
                    </svg>
                  </a>
                  {" "}
                  <a href="#contact" aria-label="YouTube (add link)" style={css("width:40px;height:40px;border-radius:50%;border:1px solid rgba(245,245,247,.14);display:flex;align-items:center;justify-content:center")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="2" y="5" width="20" height="14" rx="4" />
                      <path d="M10 9l5 3-5 3z" />
                    </svg>
                  </a>
                  {" "}
                  <a href="#contact" aria-label="Behance (add link)" style={css("width:40px;height:40px;border-radius:50%;border:1px solid rgba(245,245,247,.14);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;text-decoration:none")}>Bē</a>
                </div>
              </div>
              {" "}
              <div style={css("display:flex;gap:56px;flex-wrap:wrap;font-size:15px")}>
                <div>
                  <p className="tag" style={css("margin:0 0 16px")}>Explore</p>
                  <ul style={css("margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px")}>
                    <li><a className="navlink" href="#work">Work</a></li>
                    <li><a className="navlink" href="#services">Services</a></li>
                    <li><a className="navlink" href="#process">Process</a></li>
                    <li><a className="navlink" href="#ai">AI Lab</a></li>
                  </ul>
                </div>
                {" "}
                <div>
                  <p className="tag" style={css("margin:0 0 16px")}>Services</p>
                  <ul style={css("margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px")}>
                    <li className="navlink">Video editing</li>
                    <li className="navlink">Motion graphics</li>
                    <li className="navlink">AI content</li>
                    <li className="navlink">Event coverage</li>
                  </ul>
                </div>
                {" "}
                <div>
                  <p className="tag" style={css("margin:0 0 16px")}>Contact</p>
                  <ul style={css("margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px")}>
                    <li className="navlink">[your@email.com]</li>
                    <li>
                      <a className="navlink" href="tel:+918097963016">+91 80979 63016</a>
                    </li>
                    <li className="navlink">Mumbai, India</li>
                  </ul>
                </div>
              </div>
            </div>
            {" "}
            <div style={css("display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-top:64px;padding-top:24px;border-top:1px solid rgba(245,245,247,.08)")}>
              <p style={css("margin:0;font-size:13px;color:rgba(245,245,247,.62)")}>© 2026 Vishal. All rights reserved.</p>
              {" "}
              <a className="arrowlink" href="#top" style={css("font-size:13px")}>
                Back to top{" "}
                <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </footer>
        {" "}
        {" "}
        <a href="https://wa.me/918097963016?text=Hi%20Vishal%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project." style={css("position:fixed;left:20px;bottom:20px;z-index:40;display:inline-flex;align-items:center;gap:10px;padding:10px 16px 10px 12px;border-radius:999px;background:rgba(14,14,14,.85);backdrop-filter:blur(12px);border:1px solid rgba(245,245,247,.12);text-decoration:none;font-size:13px;font-weight:600")} target="_blank" rel="noopener noreferrer">
          <span className="live" aria-hidden="true" style={css("width:8px;height:8px;border-radius:50%;background:#3DDC84")} />
          Chat on WhatsApp
        </a>
        {" "}
        {" "}
        {v.imgOpen ? (
          <>
            <div role="dialog" aria-modal="true" aria-label={v.imgTitle} style={css("position:fixed;inset:0;z-index:60;background:rgba(6,6,6,.94);backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;padding:20px clamp(16px,4vw,64px)")}>
              <div style={css("width:100%;max-width:1100px;display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:14px")}>
                <span className="eyebrow">{v.imgTitle}</span>
                {" "}
                <button type="button" onClick={v.closeImg} aria-label="Close image" style={css("cursor:pointer;background:#111;border:1px solid rgba(245,245,247,.16);color:#F5F5F7;border-radius:50%;width:48px;height:48px;font-size:20px")}>×</button>
              </div>
              {" "}
              <div style={css("flex:1;min-height:0;width:100%;overflow:auto;display:flex;justify-content:center;align-items:flex-start")} data-native-scroll="1">
                <img src={v.imgSrc} alt={v.imgAlt} style={css(v.imgStyle)} />
              </div>
            </div>
          </>
        ) : null}
        {" "}
        {" "}
        {v.vidOpen ? (
          <>
            <div role="dialog" aria-modal="true" aria-label={v.vidTitle} style={css("position:fixed;inset:0;z-index:60;background:rgba(6,6,6,.94);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:clamp(16px,4vw,64px)")}>
              <div style={css(v.vidBox)}>
                <div style={css("display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px")}>
                  <span className="eyebrow">{v.vidLabel}</span>
                  {" "}
                  <button type="button" onClick={v.closeVid} aria-label="Close video" style={css("cursor:pointer;background:#111;border:1px solid rgba(245,245,247,.16);color:#F5F5F7;border-radius:50%;width:48px;height:48px;font-size:20px")}>×</button>
                </div>
                {" "}
                <video ref={v.reelVidRef} src={v.vidSrc} poster={v.vidPoster} controls="controls" loop="loop" playsInline="playsinline" preload="auto" aria-label={v.vidTitle} style={css(v.vidStyle)} />
              </div>
            </div>
          </>
        ) : null}
      </div>
      </>
    );
  }
}
