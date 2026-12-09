'use client';

// UCaaS white-label partner page (ucaas.uponai.com). Ported from the design
// export "UponAi Home Services Landing V4": the markup below is generated from
// the design template, and the logic mirrors the design's page script so the
// calculator, brand preview, use-case panel and scroll story behave the same.
// Styles live in ./ucaas.css, all scoped under .ucaas.

import { Component, Fragment, type ChangeEvent, type CSSProperties } from 'react';
import TurnstileField from '@/components/ui/TurnstileField';
import './ucaas.css';

type Resell = '' | 'yes' | 'no';

interface State {
  dark: boolean;
  ut: number;
  lbA: boolean;
  lbS: boolean;
  ucA: boolean;
  ucS: boolean;
  qtA: boolean;
  qtS: boolean;
  uc: number;
  seats: number;
  peak: number;
  fSeats: string;
  fPeak: string;
  resell: Resell;
  fUrl: string;
  fName: string;
  fEmail: string;
  sent: boolean;
  sending: boolean;
  formErr: boolean;
  submitErr: string;
  captchaToken: string;
  step: number;
  sub: number;
  brand: number;
  pb: number;
  cs: number;
  qp: number;
  fin: boolean;
}

type Input = ChangeEvent<HTMLInputElement>;

const SWATCHES = [
  { name: 'UponAi blue', hex: '#0157A3', soft: 'rgba(1,87,163,.10)' },
  { name: 'Teal', hex: '#0E7C7B', soft: 'rgba(14,124,123,.10)' },
  { name: 'Violet', hex: '#6A4BE8', soft: 'rgba(106,75,232,.10)' },
  { name: 'Tangerine', hex: '#E8590C', soft: 'rgba(232,89,12,.10)' },
  { name: 'Graphite', hex: '#2B323B', soft: 'rgba(43,50,59,.08)' },
];

const STEPS = [
  { title: 'Put your logo on it', line: 'Your name and colors on everything.', color: '#1668B5' },
  { title: 'Add a customer', line: 'Port their numbers. Switch Grace on.', color: '#7A5AF8' },
  { title: 'Grace answers their calls', line: 'Every call picked up.', color: '#FF7A2F' },
  { title: 'You bill them monthly', line: 'Your invoice, your price.', color: '#46B05B' },
];

const BRANDS = [
  { name: 'Harbor Voice', domain: 'harborvoice.com', hex: '#1668B5', soft: '#EAF2FC' },
  { name: 'Summit Voice', domain: 'summitvoice.com', hex: '#0E7C7B', soft: '#E6F4F3' },
  { name: 'Pinecrest Telecom', domain: 'pinecresttel.com', hex: '#C2410C', soft: '#FDEEE6' },
];

const QUOTE_WORDS = ['This', "isn't", 'a', 'generic', 'AI', 'shop', 'learning', 'telecom', 'on', 'your', 'dime.”'];

type CallRow = [string, string, string, string];
type Bar = [string, number];
interface UseCase {
  kind: string;
  org: string;
  seats: number;
  paths: number;
  cols: number;
  desc: string;
  active: number[];
  calls: CallRow[];
  chartTitle: string;
  peakLabel: string;
  bars: Bar[];
}

const USE_CASES: UseCase[] = [
  { kind: 'Hospital', org: 'St. Avery Medical Center', seats: 160, paths: 20, cols: 16, desc: "A phone at every bedside and nurses' station. Most sit idle. Calls spike at the 7 AM and 7 PM shift changes, so that's what you size for.", active: [1, 14, 16, 28, 32, 41, 54, 57, 68, 74, 82, 91, 97, 109, 112, 121, 128, 137, 146, 157],
    calls: [['IN', 'in', "Nurses' station 3W", '2:14'], ['OUT', 'out', 'Pharmacy', '1:48'], ['AI', 'ai', 'Main line · Grace', '0:36'], ['IN', 'in', 'Radiology', '3:02'], ['OUT', 'out', 'Room 412', '0:58'], ['IN', 'in', 'Lab', '1:25'], ['AI', 'ai', 'Billing line · Grace', '2:40'], ['OUT', 'out', 'Charge nurse', '4:11']],
    chartTitle: 'Most calls at once, today', peakLabel: '7 AM shift change', bars: [['6a', 11], ['7a', 20], ['8a', 16], ['9a', 13], ['10a', 11], ['12p', 10], ['2p', 11], ['4p', 10], ['6p', 13], ['7p', 19], ['9p', 7]] },
  { kind: 'Nursing home', org: 'Linden Care Residence', seats: 120, paths: 10, cols: 12, desc: 'A phone in every resident room. Calls stay steady and low all day.', active: [4, 18, 30, 37, 48, 63, 74, 91, 102, 113],
    calls: [['IN', 'in', "Nurses' station", '2:40'], ['IN', 'in', 'Room 112', '8:15'], ['OUT', 'out', 'Front desk', '1:02'], ['AI', 'ai', 'Main line · Grace', '0:31'], ['IN', 'in', 'Room 204', '5:47'], ['OUT', 'out', 'Room 315', '2:09']],
    chartTitle: 'Most calls at once, today', peakLabel: '10 calls', bars: [['8a', 5], ['9a', 7], ['10a', 8], ['11a', 7], ['12p', 10], ['1p', 8], ['2p', 7], ['3p', 5], ['4p', 7], ['5p', 8]] },
  { kind: 'Car dealership', org: 'Riverside Motors', seats: 60, paths: 12, cols: 10, desc: 'Phones in sales, service and parts. Calls stack up from 7 to 8:30 AM, again at lunch, and at the end of the day when people pick up their cars.', active: [0, 7, 12, 18, 21, 26, 32, 37, 41, 47, 51, 58],
    calls: [['IN', 'in', 'Service desk', '3:40'], ['IN', 'in', 'Service advisor 2', '2:12'], ['AI', 'ai', 'Main line · Grace', '0:48'], ['OUT', 'out', 'Parts counter', '1:30'], ['IN', 'in', 'Sales floor', '5:05'], ['AI', 'ai', 'Service line · Grace', '1:02'], ['OUT', 'out', 'Finance office', '4:18'], ['IN', 'in', 'Service advisor 1', '0:55']],
    chartTitle: 'Most calls at once, today', peakLabel: '7 to 8:30 AM', bars: [['7a', 11], ['8a', 12], ['9a', 6], ['10a', 5], ['11a', 6], ['12p', 10], ['1p', 6], ['2p', 5], ['3p', 5], ['4p', 8], ['5p', 11]] },
  { kind: 'Law firm', org: 'Hale & Moreno Law', seats: 45, paths: 8, cols: 9, desc: "A phone on every attorney's and paralegal's desk. Most of the day goes to meetings and court, so only a few lines are busy at once.", active: [1, 9, 11, 20, 22, 29, 38, 40],
    calls: [['IN', 'in', 'Reception', '2:20'], ['AI', 'ai', 'Intake line · Grace', '1:35'], ['OUT', 'out', 'Paralegal desk', '6:02'], ['IN', 'in', 'Partner office', '12:40'], ['OUT', 'out', 'Billing', '1:15'], ['IN', 'in', 'Associate office', '3:08']],
    chartTitle: 'Most calls at once, today', peakLabel: '10 AM', bars: [['8a', 4], ['9a', 7], ['10a', 8], ['11a', 5], ['12p', 4], ['1p', 5], ['2p', 7], ['3p', 5], ['4p', 4], ['5p', 3]] },
  { kind: 'Accounting firm', org: 'Brightline CPA', seats: 30, paths: 6, cols: 10, desc: 'Quiet most of the year. Calls climb in tax season, so you size for March and April, not for every desk.', active: [3, 5, 12, 15, 23, 25],
    calls: [['IN', 'in', 'Front desk', '1:50'], ['AI', 'ai', 'Main line · Grace', '0:40'], ['IN', 'in', 'Tax manager', '7:25'], ['OUT', 'out', 'Staff accountant', '3:12'], ['IN', 'in', 'Bookkeeping', '2:30']],
    chartTitle: 'Most calls at once, by month', peakLabel: 'April', bars: [['Jan', 4], ['Feb', 5], ['Mar', 6], ['Apr', 6], ['May', 2], ['Jun', 2], ['Jul', 2], ['Aug', 2], ['Sep', 4], ['Oct', 4], ['Nov', 2], ['Dec', 2]] },
];

const reduced = () => {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
};

export default class UcaasPartnerPage extends Component<Record<string, never>, State> {
  state: State = {
    dark: false, ut: 0, lbA: false, lbS: false, ucA: false, ucS: false, qtA: false, qtS: false, uc: 0,
    seats: 1500, peak: 75, fSeats: '', fPeak: '', resell: '', fUrl: '', fName: '', fEmail: '',
    sent: false, sending: false, formErr: false, submitErr: '', captchaToken: '',
    step: 0, sub: 0, brand: 0, pb: 0, cs: 4, qp: 0, fin: false,
  };

  private ct?: ReturnType<typeof setTimeout>;
  private ucTimer?: ReturnType<typeof setInterval>;
  private auto?: ReturnType<typeof setInterval>;
  private prodVis = false;
  private userPick = false;

  private root(): HTMLElement | null {
    return document.querySelector('.ucaas .root');
  }

  callTick = () => {
    // Brand cycle: 0 = cleared, 1 = new brand arrives, 2 = Grace greets, 3 = caller asks, 4 = job booked (holds).
    const dur = [450, 900, 1500, 1400, 2800];
    clearTimeout(this.ct);
    if (!this.prodVis || document.hidden) {
      this.ct = setTimeout(this.callTick, 700);
      return;
    }
    const st = this.state;
    const next = st.cs === 4 ? 0 : st.cs + 1;
    const patch: Partial<State> = { cs: next };
    if (st.cs === 0 && !this.userPick) patch.pb = (st.pb + 1) % 3;
    this.setState(patch as State);
    this.ct = setTimeout(this.callTick, dur[next]);
  };

  setDark(on: boolean) {
    // Switch instantly: flip the class right away and pause transitions for one frame.
    try {
      localStorage.setItem('uponai-theme', on ? 'dark' : 'light');
    } catch {}
    const root = this.root();
    if (root) {
      root.classList.add('notr');
      root.classList.toggle('dk', on);
    }
    document.body.style.background = on ? '#0A0F15' : '';
    document.documentElement.style.colorScheme = on ? 'dark' : '';
    this.setState({ dark: on });
    requestAnimationFrame(() => requestAnimationFrame(() => this.root()?.classList.remove('notr')));
  }

  onScroll2 = () => {
    const vh = window.innerHeight || 900;
    const patch: Partial<State> = {};
    const q = document.querySelector('.ucaas .qt2');
    if (q) {
      const r = q.getBoundingClientRect();
      const p = reduced() ? 1 : Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.5)));
      if (Math.abs(p - this.state.qp) > 0.008 || (p === 1 && this.state.qp !== 1) || (p === 0 && this.state.qp !== 0)) patch.qp = p;
    }
    ([['lb', '.lowbar2', 0.78], ['uc', '.ucpanel', 0.8], ['qt', '.qt2', 0.7]] as const).forEach(([k, sel, at]) => {
      const key = `${k}S` as const;
      if (this.state[key]) return;
      const el = document.querySelector(`.ucaas ${sel}`);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * at && r.bottom > 0) patch[key] = true;
    });
    const f = document.querySelector('.ucaas .ft2');
    if (f && !this.state.fin && f.getBoundingClientRect().top < vh * 0.95) patch.fin = true;
    const pr = document.getElementById('product');
    if (pr) {
      const r = pr.getBoundingClientRect();
      this.prodVis = r.top < vh * 0.85 && r.bottom > vh * 0.15;
    }
    if (Object.keys(patch).length) this.setState(patch as State);
  };

  onScroll = () => {
    const el = document.getElementById('pin');
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const span = r.height - vh;
    if (span < 40) return;
    const p = Math.min(0.9999, Math.max(0, -r.top / span));
    const step = Math.floor(p * 4);
    const sub = p * 4 - step;
    if (step !== this.state.step || Math.abs(sub - this.state.sub) > 0.02) this.setState({ step, sub });
  };

  componentDidMount() {
    try {
      if (localStorage.getItem('uponai-theme') === 'dark') this.setDark(true);
    } catch {}
    document.addEventListener('scroll', this.onScroll2, { passive: true, capture: true });
    window.addEventListener('resize', this.onScroll2);
    // Sections that start below the fold play once when they scroll in. Above the fold, or with reduced motion, they show finished.
    if (!reduced()) {
      const vh0 = window.innerHeight || 900;
      const arm: Partial<State> = {};
      ([['lb', '.lowbar2'], ['uc', '.ucpanel'], ['qt', '.qt2']] as const).forEach(([k, sel]) => {
        const el = document.querySelector(`.ucaas ${sel}`);
        if (el && el.getBoundingClientRect().top > vh0 * 0.85) arm[`${k}A`] = true;
      });
      if (Object.keys(arm).length) this.setState(arm as State);
      this.ucTimer = setInterval(() => {
        const el = document.querySelector('.ucaas .ucpanel');
        if (!el || document.hidden) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (r.top < vh && r.bottom > 0) this.setState((s) => ({ ut: s.ut + 1 }));
      }, 1000);
    }
    this.onScroll2();
    if (!reduced()) this.ct = setTimeout(this.callTick, 2800);
    document.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    window.addEventListener('resize', this.onScroll);
    // Not pinned (phones, small windows): play the story on a timer instead.
    const pinned = () => {
      const el = document.getElementById('pin');
      return !!el && el.getBoundingClientRect().height > (window.innerHeight || 900) * 1.5;
    };
    if (!reduced()) {
      this.auto = setInterval(() => {
        if (!pinned()) this.setState((s) => ({ step: (s.step + 1) % 4, sub: 1 }));
      }, 3200);
    }
  }

  componentWillUnmount() {
    clearInterval(this.ucTimer);
    clearTimeout(this.ct);
    clearInterval(this.auto);
    document.removeEventListener('scroll', this.onScroll2, { capture: true });
    window.removeEventListener('resize', this.onScroll2);
    document.removeEventListener('scroll', this.onScroll, { capture: true });
    window.removeEventListener('resize', this.onScroll);
    document.body.style.background = '';
    document.documentElement.style.colorScheme = '';
  }

  setCaptcha = (token: string) => this.setState({ captchaToken: token });

  send = async () => {
    const st = this.state;
    if (st.sending) return;
    const peak = parseInt(st.fPeak !== '' ? st.fPeak : String(st.peak), 10);
    const seats = st.fSeats !== '' ? st.fSeats : String(st.seats);
    const ok = st.fUrl.trim() && st.fName.trim() && /.+@.+\..+/.test(st.fEmail.trim()) && peak > 0;
    if (!ok) {
      this.setState({ formErr: true });
      return;
    }
    if (!st.captchaToken) {
      this.setState({ submitErr: 'Please complete the verification check.' });
      return;
    }
    this.setState({ sending: true, submitErr: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'partner',
          website: st.fUrl.trim(),
          fullName: st.fName.trim(),
          firstName: st.fName.trim().split(/\s+/)[0],
          lastName: st.fName.trim().split(/\s+/).slice(1).join(' '),
          email: st.fEmail.trim(),
          seats,
          peakCalls: String(peak),
          resellsUcaas: st.resell,
          captchaToken: st.captchaToken,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      this.setState({ sent: true, sending: false });
    } catch (err) {
      this.setState({
        sending: false,
        captchaToken: '',
        submitErr: err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      });
    }
  };

  renderVals() {
    const st = this.state;
    const cur = SWATCHES[st.brand] || SWATCHES[0];
    const goStep = (i: number) => {
      clearInterval(this.auto);
      const el = document.getElementById('pin');
      if (el) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const span = r.height - vh;
        if (span > 40) {
          const top = window.scrollY + r.top + span * ((i + 0.5) / 4);
          window.scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' });
        }
      }
      this.setState({ step: i, sub: 0.5 });
    };
    const added = st.step >= 1;
    const pbc = BRANDS[st.pb] || BRANDS[0];
    const c = USE_CASES[st.uc] || USE_CASES[0];
    const ut = st.ut;
    const mx = Math.max(...c.bars.map((b) => b[1]));
    const lit = new Set<number>();
    c.active.forEach((a, j) => {
      let x = (a + Math.floor((ut + j * 3) / 5) * 17) % c.seats;
      while (lit.has(x)) x = (x + 1) % c.seats;
      lit.add(x);
    });
    const firstName = st.fName.trim().split(' ')[0] || 'there';
    return {
      pb: st.pb, cs: st.cs, pbHex: pbc.hex, pbSoft: pbc.soft, pbName: pbc.name, pbDomain: pbc.domain,
      pbOpts: BRANDS.map((b, i) => ({
        name: b.name, hex: b.hex, on: i === st.pb, cls: i === st.pb ? 'on' : '',
        pick: () => {
          this.userPick = true;
          clearTimeout(this.ct);
          if (reduced()) {
            this.setState({ pb: i, cs: 4 });
            return;
          }
          this.setState({ pb: i, cs: 1 });
          this.ct = setTimeout(this.callTick, 900);
        },
      })),
      qWords: QUOTE_WORDS.map((t, i) => ({ t, c: '', o: Math.min(1, Math.max(0.2, st.qp * (QUOTE_WORDS.length + 3) - i)).toFixed(3) })),
      ftCls: st.fin ? 'in' : '',
      dark: st.dark, dkCls: st.dark ? 'dk' : '', thmLabel: st.dark ? 'Switch to light mode' : 'Switch to dark mode',
      toggleDark: () => this.setDark(!this.state.dark),
      lbCls: st.lbA ? (st.lbS ? 'go' : 'pre') : '', ucCls: st.ucA ? (st.ucS ? 'go' : 'pre') : '', qtCls: st.qtA ? (st.qtS ? 'go' : 'pre') : '',
      ucRk: st.uc % 2 ? 'ka' : 'kb',
      ucTabs: USE_CASES.map((u, i) => ({ label: u.kind, on: st.uc === i, cls: st.uc === i ? 'on' : '', pick: () => this.setState({ uc: i }) })),
      uc: {
        ...c,
        // Live feel: lit phones hop every few seconds and call timers tick while the panel is on screen.
        tiles: Array.from({ length: c.seats }, (_, i) => ({ c: lit.has(i) ? 'on' : '' })),
        calls: c.calls.slice(0, 6).map(([dir, dc, name, t]) => {
          const [m, s] = t.split(':');
          const secs = parseInt(m, 10) * 60 + parseInt(s, 10) + ut;
          return { dir, dc, name, t: Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') };
        }),
        ratio: Math.round(c.seats / c.paths),
        bars: c.bars.map(([l, val], i) => ({ l, i, h: Math.round((val / mx) * 100) + '%', c: val === mx ? 'pk' : '' })),
      },
      seats: st.seats, seatsLabel: st.seats.toLocaleString('en-US'),
      peak: st.peak, peakR: Math.min(500, st.peak),
      ratio: Math.max(1, Math.round(st.seats / Math.max(1, st.peak))).toLocaleString('en-US'),
      basePaths: st.peak.toLocaleString('en-US'),
      pathW: Math.min(100, Math.max(2, (st.peak / st.seats) * 100)).toFixed(1) + '%',
      // Moving seats re-estimates peak calls (about 20 seats per call path); peak can then be set on its own.
      setSeats: (e: Input) => {
        const val = parseInt(e.target.value, 10) || 50;
        this.setState({ seats: val, peak: Math.max(1, Math.ceil(val / 20)) });
      },
      setPeak: (e: Input) => this.setState({ peak: Math.max(1, parseInt(e.target.value, 10) || 1) }),
      setPeakN: (e: Input) => {
        const val = parseInt(e.target.value, 10);
        if (val > 0) this.setState({ peak: Math.min(2000, val) });
      },
      seatOpts2: [250, 500, 1500, 3000].map((val) => ({ label: val.toLocaleString('en-US'), cls: st.seats === val ? 'on' : '', pick: () => this.setState({ seats: val, peak: Math.ceil(val / 20) }) })),
      yesCls: st.resell === 'yes' ? 'on' : '', noCls: st.resell === 'no' ? 'on' : '',
      isYes: st.resell === 'yes', isNo: st.resell === 'no', noPick: !st.resell,
      pickYes: () => this.setState({ resell: 'yes' }), pickNo: () => this.setState({ resell: 'no' }),
      fUrl: st.fUrl, fName: st.fName, fEmail: st.fEmail, formErr: st.formErr,
      // Prefilled from the sizer above until the applicant edits them.
      fSeatsV: st.fSeats !== '' ? st.fSeats : String(st.seats), fPeakV: st.fPeak !== '' ? st.fPeak : String(st.peak),
      setFSeats: (e: Input) => this.setState({ fSeats: e.target.value, formErr: false }),
      setFPeak: (e: Input) => this.setState({ fPeak: e.target.value, formErr: false }),
      setUrl: (e: Input) => this.setState({ fUrl: e.target.value, formErr: false }),
      setName: (e: Input) => this.setState({ fName: e.target.value, formErr: false }),
      setEmail: (e: Input) => this.setState({ fEmail: e.target.value, formErr: false }),
      send: this.send,
      sent: st.sent, notSent: !st.sent, firstName,
      step: st.step,
      steps: STEPS.map((d, i) => ({
        ...d, n: String(i + 1),
        cls: i === st.step ? 'on' : i < st.step ? 'done' : '',
        cur: (i === st.step ? 'step' : 'false') as 'step' | 'false',
        fill: i < st.step ? '100%' : i === st.step ? Math.round(st.sub * 100) + '%' : '0%',
        pick: () => goStep(i),
      })),
      kCust: added ? '25' : '24', kPaths: added ? '99' : '96', kUsers: added ? '426' : '412', kNums: added ? '63' : '61',
      brand: cur.hex, brandSoft: cur.soft,
      swatches: SWATCHES.map((w, i) => ({ ...w, on: i === st.brand, cls: i === st.brand ? 'on' : '', pick: () => this.setState({ brand: i }) })),
    };
  }

  render() {
    const v = this.renderVals();
    const st = this.state;
    return (
      <div className="ucaas">
      <div className={`root ${v.dkCls}`} style={{ background: "#FFFFFF", minHeight: "100vh" }}>
        <div className="wrap">
          <header className="nav">
            <a href="https://uponai.com/" aria-label="UponAi home" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
              {' '}
              <img className="uamark" src="/ucaas/uamark.png" width="28" height="28" alt="" aria-hidden="true" style={{ display: "block", flex: "none" }} />
              {' '}
              <span style={{ fontFamily: "var(--uc-sans), Inter, system-ui, sans-serif", fontSize: "20px", fontWeight: "800", letterSpacing: "-0.02em", color: "#2A76CC" }}>
                Upon
                <span style={{ color: "#46B05B" }}>
                  Ai
                </span>
              </span>
              {' '}
              <span style={{ fontSize: "14px", color: "#5D6672", marginLeft: "6px" }}>
                Partners
              </span>
              {' '}
            </a>
            <nav className="navl" aria-label="Partner">
              <a href="#charge">
                How we charge
              </a>
              <a href="#product">
                Product
              </a>
              <a href="#ways">
                Ways to partner
              </a>
            </nav>
            <div className="navr">
              <button type="button" className="thm" onClick={v.toggleDark} aria-label={v.thmLabel} aria-pressed={v.dark}>
                {' '}
                <svg className="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
                </svg>
                {' '}
                <svg className="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
                </svg>
                {' '}
              </button>
              <a className="tl" href="#apply">
                Apply to partner{' '}
                <span>
                  →
                </span>
              </a>
            </div>
          </header>
          <section className="intro2">
            <div className="i2l">
              <span className="eyb load">
                <i />
                White label for UCaaS providers
              </span>
              <h1 className="h1s">
                <span className="ln">
                  <span>
                    Sell phone systems
                  </span>
                </span>
                <span className="ln">
                  <span>
                    under{' '}
                    <span className="gtext">
                      your own name.
                    </span>
                  </span>
                </span>
              </h1>
            </div>
            <div className="i2r load" style={{ animationDelay: "320ms" }}>
              <p className="sub">
                Unlimited users and an AI receptionist for your customers. Bill them however you want, by the path or by the seat.
              </p>
              <div className="cta">
                <a className="btn" href="#apply">
                  Apply to partner
                </a>
                <a className="tl" href="#charge">
                  How we charge{' '}
                  <span>
                    →
                  </span>
                </a>
              </div>
            </div>
          </section>
          <section className="pin" id="pin">
            <div className="pinframe">
              <div className="story vt">
                <div className="hleft">
                  <ol className="hsteps" aria-label="How reselling UponAi works">
                    {v.steps.map((s, i0) => (
                      <Fragment key={i0}>
                        <li className={`hs2 ${s.cls}`}>
                          {' '}
                          <button type="button" className="hsb" onClick={s.pick} aria-current={s.cur}>
                            {' '}
                            <span className="sn" style={{ "--c": s.color } as CSSProperties}>
                              {s.n}
                            </span>
                            {' '}
                            <span className="stx">
                              <b>
                                {s.title}
                              </b>
                              <span>
                                {s.line}
                              </span>
                            </span>
                            {' '}
                          </button>
                          {' '}
                          <span className="sbar">
                            <i style={{ width: s.fill, background: s.color }} />
                          </span>
                          {' '}
                        </li>
                      </Fragment>
                    ))}
                  </ol>
                  <div className="swbar">
                    <div className="sws" role="radiogroup" aria-label="Preview a brand color">
                      {v.swatches.map((w, i1) => (
                        <Fragment key={i1}>
                          <button type="button" className={`sw ${w.cls}`} role="radio" aria-checked={w.on} aria-label={w.name} onClick={w.pick} style={{ background: w.hex }} />
                        </Fragment>
                      ))}
                    </div>
                    <span>
                      Try your brand color
                    </span>
                  </div>
                </div>
                <div className={`scene st${v.step}`} aria-hidden="true">
                  <span className="blob b1" />
                  <span className="blob b2" />
                  <span className="blob b3" />
                  <span className="sticker">
                    Your logo here
                  </span>
                  <div className="browser">
                    <div className="bbar">
                      <span style={{ display: "flex", gap: "6px" }}>
                        <i className="tlx" />
                        <i className="tlx" />
                        <i className="tlx" />
                      </span>
                      <span className="url">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#8A939E" strokeWidth="2.4" strokeLinecap="round">
                          <rect x="5" y="11" width="14" height="10" rx="2" />
                          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                        portal.harborvoice.com
                      </span>
                    </div>
                    <div className="pbrand">
                      <span className="mk logo" style={{ background: v.brand }}>
                        H
                      </span>
                      <b>
                        Harbor Voice
                      </b>
                      <span className="pnav2">
                        <span className="on">
                          Customers
                        </span>
                        <span>
                          Numbers
                        </span>
                        <span>
                          AI agents
                        </span>
                        <span>
                          Invoices
                        </span>
                      </span>
                    </div>
                    <div className="main">
                      <div className="mtop">
                        <b>
                          Customers
                        </b>
                        <span className="add" style={{ background: v.brand }}>
                          Add customer
                        </span>
                      </div>
                      <div className="kpis">
                        <div className="kpi">
                          <span>
                            Customers
                          </span>
                          <b>
                            {v.kCust}
                          </b>
                        </div>
                        <div className="kpi">
                          <span>
                            Call paths
                          </span>
                          <b>
                            {v.kPaths}
                          </b>
                        </div>
                        <div className="kpi">
                          <span>
                            Users
                          </span>
                          <b>
                            {v.kUsers}
                          </b>
                        </div>
                        <div className="kpi">
                          <span>
                            Phone numbers
                          </span>
                          <b>
                            {v.kNums}
                          </b>
                        </div>
                      </div>
                      <div className="tbl">
                        <div className="tr th">
                          <span>
                            Customer
                          </span>
                          <span>
                            Paths
                          </span>
                          <span>
                            Users
                          </span>
                          <span>
                            AI
                          </span>
                        </div>
                        <div className="tr newrow">
                          <span>
                            Cedar Ridge HVAC{' '}
                            <em className="newtag">
                              New
                            </em>
                          </span>
                          <span className="num">
                            3
                          </span>
                          <span className="num">
                            14
                          </span>
                          <span className="tog" style={{ background: v.brand }} />
                        </div>
                        <div className="tr">
                          <span>
                            Northside Heating
                          </span>
                          <span className="num">
                            4
                          </span>
                          <span className="num">
                            18
                          </span>
                          <span className="tog" style={{ background: v.brand }} />
                        </div>
                        <div className="tr">
                          <span>
                            Linden Dental
                          </span>
                          <span className="num">
                            6
                          </span>
                          <span className="num">
                            27
                          </span>
                          <span className="tog" style={{ background: v.brand }} />
                        </div>
                        <div className="tr">
                          <span>
                            Bayview CPA
                          </span>
                          <span className="num">
                            3
                          </span>
                          <span className="num">
                            12
                          </span>
                          <span className="tog" style={{ background: v.brand }} />
                        </div>
                        <div className="tr fillr">
                          <span>
                            <i className="bar" style={{ width: "44%" }} />
                          </span>
                          <span>
                            <i className="bar" style={{ width: "12px" }} />
                          </span>
                          <span>
                            <i className="bar" style={{ width: "16px" }} />
                          </span>
                          <span className="tog off" />
                        </div>
                        <div className="tr fillr">
                          <span>
                            <i className="bar" style={{ width: "58%" }} />
                          </span>
                          <span>
                            <i className="bar" style={{ width: "12px" }} />
                          </span>
                          <span>
                            <i className="bar" style={{ width: "18px" }} />
                          </span>
                          <span className="tog off" />
                        </div>
                        <div className="tr fillr">
                          <span>
                            <i className="bar" style={{ width: "36%" }} />
                          </span>
                          <span>
                            <i className="bar" style={{ width: "10px" }} />
                          </span>
                          <span>
                            <i className="bar" style={{ width: "14px" }} />
                          </span>
                          <span className="tog off" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="toast">
                    <span className="tic" style={{ background: v.brandSoft }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={v.brand} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span>
                      <b>
                        Cedar Ridge HVAC added
                      </b>
                      <br />
                      2 numbers porting · Grace is on
                    </span>
                  </div>
                  <div className="invpop">
                    <div className="ivh">
                      <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "600" }}>
                        <span className="mk" style={{ background: v.brand, width: "22px", height: "22px", fontSize: "11px" }}>
                          H
                        </span>
                        Harbor Voice
                      </span>
                      <span className="paid">
                        Paid
                      </span>
                    </div>
                    <div className="ivl">
                      <span>
                        Cedar Ridge HVAC · 3 call paths
                      </span>
                      <span>
                        Your price
                      </span>
                    </div>
                    <div className="ivl">
                      <span>
                        2 numbers
                      </span>
                      <span>
                        Your price
                      </span>
                    </div>
                    <div className="ivl">
                      <span>
                        14 users
                      </span>
                      <span>
                        Included
                      </span>
                    </div>
                    <div className="ivt">
                      <span>
                        December
                      </span>
                      <span>
                        Sent
                      </span>
                    </div>
                  </div>
                  <div className="phone">
                    <div className="scr">
                      <span className="wall" />
                      <span className="isl" />
                      <div className="ph-home">
                        <div className="clock">
                          9:41
                        </div>
                        <div className="date">
                          Tuesday, December 2
                        </div>
                        <div className="lnote">
                          <span className="mk" style={{ background: v.brand, width: "30px", height: "30px" }}>
                            H
                          </span>
                          <span>
                            <b>
                              Harbor Voice
                            </b>
                            <br />
                            You&apos;re all set up. Calls ring here.
                          </span>
                        </div>
                      </div>
                      <div className="ph-ring">
                        <span className="avr">
                          CR
                        </span>
                        <b>
                          Incoming call
                        </b>
                        <small>
                          Cedar Ridge HVAC main line
                        </small>
                        <span className="ringdots">
                          <i />
                          <i />
                          <i />
                        </span>
                      </div>
                      <div className="ph-call">
                        <div className="callhd">
                          <span className="av">
                            G
                          </span>
                          <b>
                            Grace
                          </b>
                          <small>
                            Cedar Ridge HVAC · 0:42
                          </small>
                          <span className="wave">
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                        </div>
                        <div className="msgs">
                          <div className="m in">
                            Our furnace stopped working.
                          </div>
                          <div className="m out">
                            I can send a tech tomorrow at 8. What&apos;s the address?
                          </div>
                        </div>
                        <div className="booked">
                          <span className="ic">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1668B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="4" width="18" height="17" rx="3" />
                              <path d="M3 9h18M8 2v4M16 2v4" />
                            </svg>
                          </span>
                          <span>
                            <b>
                              Job booked
                            </b>
                            <br />
                            <span style={{ color: "#5D6672" }}>
                              Wed 8:00 AM · 22 Birch Rd
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="proof" aria-label="Why partners choose UponAi">
            <div className="pf1 pc">
              <div className="pvis" aria-hidden="true">
                <span className="avs">
                  <span className="avi" title="Maya">
                    <svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <defs>
                        <clipPath id="av-maya">
                          <circle cx="44" cy="44" r="44" />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#av-maya)">
                        <rect width="88" height="88" fill="#2BA59A" />
                        <circle cx="70" cy="16" r="22" fill="#fff" opacity=".10" />
                        <circle cx="44" cy="34" r="22" fill="#1E1714" />
                        <circle cx="26" cy="46" r="9" fill="#1E1714" />
                        <circle cx="62" cy="46" r="9" fill="#1E1714" />
                        <circle cx="28" cy="58" r="7" fill="#1E1714" />
                        <circle cx="60" cy="58" r="7" fill="#1E1714" />
                        <path d="M12 92c2-18 15-27 32-27s30 9 32 27z" fill="#F4F1EA" />
                        <path d="M36 58h16v9c0 5-16 5-16 0z" fill="#8D5A3B" />
                        <ellipse cx="44" cy="60" rx="9" ry="3" fill="rgba(0,0,0,.08)" />
                        <ellipse cx="44" cy="42" rx="14.5" ry="17" fill="#8D5A3B" />
                        <ellipse cx="29.6" cy="44" rx="2.6" ry="3.6" fill="#8D5A3B" />
                        <ellipse cx="58.4" cy="44" rx="2.6" ry="3.6" fill="#8D5A3B" />
                        <path d="M30 36c2-10 9-15 14-15s12 5 14 15c-5-5-9-7-14-7s-9 2-14 7z" fill="#1E1714" />
                        <circle cx="33" cy="30" r="5" fill="#1E1714" />
                        <circle cx="55" cy="30" r="5" fill="#1E1714" />
                        <circle cx="38.6" cy="43" r="1.6" fill="#1D2329" />
                        <circle cx="49.4" cy="43" r="1.6" fill="#1D2329" />
                        <path d="M39.5 51.5c2.6 2.4 6.4 2.4 9 0" stroke="#1D2329" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                        <ellipse cx="35" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <ellipse cx="53" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <circle cx="29.6" cy="50" r="1.6" fill="#FFD43B" />
                        <circle cx="58.4" cy="50" r="1.6" fill="#FFD43B" />
                      </g>
                    </svg>
                  </span>
                  <span className="avi" title="Dev">
                    <svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <defs>
                        <clipPath id="av-dev">
                          <circle cx="44" cy="44" r="44" />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#av-dev)">
                        <rect width="88" height="88" fill="#8B6CF0" />
                        <circle cx="70" cy="16" r="22" fill="#fff" opacity=".10" />
                        <path d="M12 92c2-18 15-27 32-27s30 9 32 27z" fill="#1F3B5C" />
                        <path d="M36 58h16v9c0 5-16 5-16 0z" fill="#B97A52" />
                        <ellipse cx="44" cy="60" rx="9" ry="3" fill="rgba(0,0,0,.08)" />
                        <ellipse cx="44" cy="42" rx="14.5" ry="17" fill="#B97A52" />
                        <ellipse cx="29.6" cy="44" rx="2.6" ry="3.6" fill="#B97A52" />
                        <ellipse cx="58.4" cy="44" rx="2.6" ry="3.6" fill="#B97A52" />
                        <path d="M29.5 40c-1-12 6-19 14.5-19s16 6 14.5 19c-2-6-6-10-14.5-10S31.5 34 29.5 40z" fill="#231A15" />
                        <path d="M30 46c1 10 7 15 14 15s13-5 14-15c-2 4-4 6-6 6-3-2-5-2-8-2s-5 0-8 2c-2 0-4-2-6-6z" fill="#231A15" />
                        <circle cx="38.6" cy="43" r="1.6" fill="#1D2329" />
                        <circle cx="49.4" cy="43" r="1.6" fill="#1D2329" />
                        <path d="M39.5 51.5c2.6 2.4 6.4 2.4 9 0" stroke="#1D2329" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                        <ellipse cx="35" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <ellipse cx="53" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <path d="M40 52.5c2.4 1.6 5.6 1.6 8 0" stroke="#F4E6DA" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                      </g>
                    </svg>
                  </span>
                  <span className="avi" title="Sara">
                    <svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <defs>
                        <clipPath id="av-sara">
                          <circle cx="44" cy="44" r="44" />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#av-sara)">
                        <rect width="88" height="88" fill="#4CB36A" />
                        <circle cx="70" cy="16" r="22" fill="#fff" opacity=".10" />
                        <path d="M24 46c0-17 9-26 20-26s20 9 20 26v6c0 4-3 6-6 6H30c-3 0-6-2-6-6z" fill="#9C4A23" />
                        <path d="M12 92c2-18 15-27 32-27s30 9 32 27z" fill="#FFFFFF" />
                        <path d="M36 58h16v9c0 5-16 5-16 0z" fill="#F2CDB3" />
                        <ellipse cx="44" cy="60" rx="9" ry="3" fill="rgba(0,0,0,.08)" />
                        <ellipse cx="44" cy="42" rx="14.5" ry="17" fill="#F2CDB3" />
                        <ellipse cx="29.6" cy="44" rx="2.6" ry="3.6" fill="#F2CDB3" />
                        <ellipse cx="58.4" cy="44" rx="2.6" ry="3.6" fill="#F2CDB3" />
                        <path d="M29.5 41c0-11 6-17 14.5-17 9 0 15 6 15 17-6-2-11-6-14-11-3 5-9 9-15.5 11z" fill="#B0552A" />
                        <circle cx="38.6" cy="43" r="1.6" fill="#1D2329" />
                        <circle cx="49.4" cy="43" r="1.6" fill="#1D2329" />
                        <path d="M39.5 51.5c2.6 2.4 6.4 2.4 9 0" stroke="#1D2329" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                        <ellipse cx="35" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <ellipse cx="53" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <path d="M12 92c2-18 15-27 32-27s30 9 32 27z" fill="none" />
                        <path d="M36 66l8 7 8-7" stroke="#4CB36A" strokeWidth="2" fill="none" />
                      </g>
                    </svg>
                  </span>
                  <span className="avi" title="Alex">
                    <svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <defs>
                        <clipPath id="av-alex">
                          <circle cx="44" cy="44" r="44" />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#av-alex)">
                        <rect width="88" height="88" fill="#0E7C7B" />
                        <circle cx="70" cy="16" r="22" fill="#fff" opacity=".10" />
                        <path d="M12 92c2-18 15-27 32-27s30 9 32 27z" fill="#E9EDF2" />
                        <path d="M36 58h16v9c0 5-16 5-16 0z" fill="#E2B48F" />
                        <ellipse cx="44" cy="60" rx="9" ry="3" fill="rgba(0,0,0,.08)" />
                        <ellipse cx="44" cy="42" rx="14.5" ry="17" fill="#E2B48F" />
                        <ellipse cx="29.6" cy="44" rx="2.6" ry="3.6" fill="#E2B48F" />
                        <ellipse cx="58.4" cy="44" rx="2.6" ry="3.6" fill="#E2B48F" />
                        <path d="M29.5 39c-.5-11 6-18 15-18 8 0 15 5 14.5 15-6-1-12-4-15-9-3 5-8 9-14.5 12z" fill="#4A3426" />
                        <circle cx="38.6" cy="43" r="1.6" fill="#1D2329" />
                        <circle cx="49.4" cy="43" r="1.6" fill="#1D2329" />
                        <path d="M39.5 51.5c2.6 2.4 6.4 2.4 9 0" stroke="#1D2329" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                        <ellipse cx="35" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <ellipse cx="53" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <g fill="none" stroke="#1D2329" strokeWidth="1.6">
                          <rect x="32.5" y="38.5" width="10.5" height="8.5" rx="3.5" />
                          <rect x="45" y="38.5" width="10.5" height="8.5" rx="3.5" />
                          <path d="M43 42.5h2" />
                        </g>
                      </g>
                    </svg>
                  </span>
                  <span className="avi" title="Jo">
                    <svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <defs>
                        <clipPath id="av-jo">
                          <circle cx="44" cy="44" r="44" />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#av-jo)">
                        <rect width="88" height="88" fill="#6A4BE8" />
                        <circle cx="70" cy="16" r="22" fill="#fff" opacity=".10" />
                        <path d="M24 50c0-20 9-30 20-30s20 10 20 30c0 10-3 16-6 20H30c-3-4-6-10-6-20z" fill="#0E7C7B" />
                        <path d="M12 92c2-18 15-27 32-27s30 9 32 27z" fill="#FFB547" />
                        <path d="M36 58h16v9c0 5-16 5-16 0z" fill="#C98B63" />
                        <ellipse cx="44" cy="60" rx="9" ry="3" fill="rgba(0,0,0,.08)" />
                        <ellipse cx="44" cy="42" rx="14.5" ry="17" fill="#C98B63" />
                        <ellipse cx="29.6" cy="44" rx="2.6" ry="3.6" fill="#C98B63" />
                        <ellipse cx="58.4" cy="44" rx="2.6" ry="3.6" fill="#C98B63" />
                        <path d="M29 40c1-11 7-17 15-17s14 6 15 17c-4-5-9-8-15-8s-11 3-15 8z" fill="#139A98" />
                        <circle cx="38.6" cy="43" r="1.6" fill="#1D2329" />
                        <circle cx="49.4" cy="43" r="1.6" fill="#1D2329" />
                        <path d="M39.5 51.5c2.6 2.4 6.4 2.4 9 0" stroke="#1D2329" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                        <ellipse cx="35" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <ellipse cx="53" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                      </g>
                    </svg>
                  </span>
                  <span className="avi more">
                    +40
                  </span>
                </span>
              </div>
              <span className="pbig">
                $0
              </span>
              <b>
                per user, every user
              </b>
              <p>
                Add as many users as you like. We never charge you per seat.
              </p>
            </div>
            <div className="pf2 pc">
              <div className="pvis" aria-hidden="true">
                <span className="gpill">
                  <span className="gav gimg">
                    <svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <defs>
                        <clipPath id="av-grace">
                          <circle cx="44" cy="44" r="44" />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#av-grace)">
                        <rect width="88" height="88" fill="#6A4BE8" />
                        <circle cx="70" cy="16" r="22" fill="#fff" opacity=".10" />
                        <path d="M26 44c0-16 8-25 18-25s18 9 18 25c0 6-2 10-4 12H30c-2-2-4-6-4-12z" fill="#2B1D17" />
                        <circle cx="62" cy="30" r="7" fill="#2B1D17" />
                        <path d="M12 92c2-18 15-27 32-27s30 9 32 27z" fill="#FFFFFF" />
                        <path d="M36 58h16v9c0 5-16 5-16 0z" fill="#E7B48E" />
                        <ellipse cx="44" cy="60" rx="9" ry="3" fill="rgba(0,0,0,.08)" />
                        <ellipse cx="44" cy="42" rx="14.5" ry="17" fill="#E7B48E" />
                        <ellipse cx="29.6" cy="44" rx="2.6" ry="3.6" fill="#E7B48E" />
                        <ellipse cx="58.4" cy="44" rx="2.6" ry="3.6" fill="#E7B48E" />
                        <path d="M29.5 40c0-10 6-17 14.5-17 9 0 15 7 14.5 17-5-6-10-8-14.5-8s-10 2-14.5 8z" fill="#3A281F" />
                        <circle cx="38.6" cy="43" r="1.6" fill="#1D2329" />
                        <circle cx="49.4" cy="43" r="1.6" fill="#1D2329" />
                        <path d="M39.5 51.5c2.6 2.4 6.4 2.4 9 0" stroke="#1D2329" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                        <ellipse cx="35" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <ellipse cx="53" cy="48" rx="2.6" ry="1.5" fill="#F08C8C" opacity=".35" />
                        <path d="M27 44c0-11 7-19 17-19s17 8 17 19" stroke="#14191F" strokeWidth="2.2" fill="none" />
                        <rect x="24" y="40" width="6" height="10" rx="3" fill="#14191F" />
                        <rect x="58" y="40" width="6" height="10" rx="3" fill="#14191F" />
                        <path d="M27 49c0 6 4 9 10 9" stroke="#14191F" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                        <circle cx="38" cy="58" r="1.8" fill="#14191F" />
                      </g>
                    </svg>
                  </span>
                  <span className="gtx">
                    <b>
                      Grace
                    </b>
                    <small>
                      Answering · 0:12
                    </small>
                  </span>
                  <span className="gw">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </span>
              </div>
              <span className="pbig">
                Included
              </span>
              <b>
                AI receptionist minutes
              </b>
              <p>
                Every call path comes with Grace. No second product to sell.
              </p>
            </div>
            <div className="pf3 pc">
              <div className="pvis" aria-hidden="true">
                <span className="years">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i className="hi" />
                </span>
              </div>
              <span className="pbig">
                30 yrs
              </span>
              <b>
                in telecom and managed services
              </b>
              <p>
                Built by a team that has run real phone networks for decades.
              </p>
            </div>
          </section>
          <section className={`lowbar2 ${v.lbCls}`} aria-label="Getting started">
            <div className="lbhead">
              <div>
                <span className="lbk">
                  <i />
                  Platform as a service
                </span>
                <h2 className="h2">
                  Adding a second white-label platform just makes sense.
                </h2>
              </div>
              <p className="sub">
                All on a platform you already know and love. You get a true platform as a service instead of buying seats.
              </p>
            </div>
            <div className="lbcards">
              <article className="lbc" style={{ "--c": "0" } as CSSProperties}>
                <div className="lbv" aria-hidden="true">
                  <div className="mini rcpt">
                    <div className="mh">
                      <b>
                        Partner setup
                      </b>
                      <span>
                        Summary
                      </span>
                    </div>
                    <div className="rcl" style={{ "--r": "0" } as CSSProperties}>
                      <span>
                        Platform setup
                      </span>
                      <span>
                        $0.00
                      </span>
                    </div>
                    <div className="rcl" style={{ "--r": "1" } as CSSProperties}>
                      <span>
                        Minimum commitment
                      </span>
                      <span>
                        None
                      </span>
                    </div>
                    <div className="rct" style={{ "--r": "2" } as CSSProperties}>
                      <span>
                        Due today
                      </span>
                      <b>
                        $0.00
                      </b>
                      <i className="rck">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </i>
                    </div>
                  </div>
                </div>
                <h3>
                  No upfront cost
                </h3>
                <p>
                  No financial commitment to get started.
                </p>
              </article>
              <article className="lbc" style={{ "--c": "1" } as CSSProperties}>
                <div className="lbv" aria-hidden="true">
                  <div className="mini agr">
                    <div className="mh">
                      <b>
                        Agreement
                      </b>
                      <span className="tag">
                        Month to month
                      </span>
                    </div>
                    <div className="mos">
                      <span className="mo" style={{ "--i": "0" } as CSSProperties}>
                        <i>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </i>
                        Jan
                      </span>
                      <span className="mo" style={{ "--i": "1" } as CSSProperties}>
                        <i>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </i>
                        Feb
                      </span>
                      <span className="mo" style={{ "--i": "2" } as CSSProperties}>
                        <i>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </i>
                        Mar
                      </span>
                      <span className="mo" style={{ "--i": "3" } as CSSProperties}>
                        <i>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </i>
                        Apr
                      </span>
                      <span className="mo" style={{ "--i": "4" } as CSSProperties}>
                        <i>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </i>
                        May
                      </span>
                      <span className="mo" style={{ "--i": "5" } as CSSProperties}>
                        <i>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </i>
                        Jun
                      </span>
                    </div>
                    <div className="agf">
                      <span>
                        Renews monthly
                      </span>
                      <span>
                        No lock-in
                      </span>
                    </div>
                  </div>
                </div>
                <h3>
                  No long-term contract
                </h3>
                <p>
                  Stay because it works, not because you signed.
                </p>
              </article>
              <article className="lbc" style={{ "--c": "2" } as CSSProperties}>
                <div className="lbv" aria-hidden="true">
                  <div className="mini sts">
                    <div className="mh">
                      <b>
                        Northside Heating
                      </b>
                      <span>
                        Users
                      </span>
                    </div>
                    <div className="stn">
                      <span className="odo sm" aria-hidden="true">
                        <span className="dg">
                          <span className="strip" style={{ "--from": "1", "--to": "4", "--dl": "140ms" } as CSSProperties}>
                            <i>
                              0
                            </i>
                            <i>
                              1
                            </i>
                            <i>
                              2
                            </i>
                            <i>
                              3
                            </i>
                            <i>
                              4
                            </i>
                            <i>
                              5
                            </i>
                            <i>
                              6
                            </i>
                            <i>
                              7
                            </i>
                            <i>
                              8
                            </i>
                            <i>
                              9
                            </i>
                            <i>
                              0
                            </i>
                            <i>
                              1
                            </i>
                            <i>
                              2
                            </i>
                            <i>
                              3
                            </i>
                            <i>
                              4
                            </i>
                            <i>
                              5
                            </i>
                            <i>
                              6
                            </i>
                            <i>
                              7
                            </i>
                            <i>
                              8
                            </i>
                            <i>
                              9
                            </i>
                          </span>
                        </span>
                        <span className="dg">
                          <span className="strip" style={{ "--from": "2", "--to": "8", "--dl": "0ms" } as CSSProperties}>
                            <i>
                              0
                            </i>
                            <i>
                              1
                            </i>
                            <i>
                              2
                            </i>
                            <i>
                              3
                            </i>
                            <i>
                              4
                            </i>
                            <i>
                              5
                            </i>
                            <i>
                              6
                            </i>
                            <i>
                              7
                            </i>
                            <i>
                              8
                            </i>
                            <i>
                              9
                            </i>
                            <i>
                              0
                            </i>
                            <i>
                              1
                            </i>
                            <i>
                              2
                            </i>
                            <i>
                              3
                            </i>
                            <i>
                              4
                            </i>
                            <i>
                              5
                            </i>
                            <i>
                              6
                            </i>
                            <i>
                              7
                            </i>
                            <i>
                              8
                            </i>
                            <i>
                              9
                            </i>
                          </span>
                        </span>
                      </span>
                      <span className="avs2">
                        <span className="av2" style={{ "--i": "0", background: "#1668B5" } as CSSProperties}>
                          MR
                        </span>
                        <span className="av2" style={{ "--i": "1", background: "#0E7C7B" } as CSSProperties}>
                          DK
                        </span>
                        <span className="av2" style={{ "--i": "2", background: "#7A5AF8" } as CSSProperties}>
                          SL
                        </span>
                        <span className="av2" style={{ "--i": "3", background: "#C2410C" } as CSSProperties}>
                          AJ
                        </span>
                        <span className="av2" style={{ "--i": "4", background: "#2E9E5B" } as CSSProperties}>
                          TP
                        </span>
                        <span className="av2" style={{ "--i": "5", background: "#14191F" } as CSSProperties}>
                          +43
                        </span>
                      </span>
                    </div>
                    <div className="stf">
                      <span>
                        Seat fees to you
                      </span>
                      <b>
                        $0
                      </b>
                    </div>
                  </div>
                </div>
                <h3>
                  No seats to buy
                </h3>
                <p>
                  You pay for call paths and numbers. Bill your customers however you want.
                </p>
              </article>
            </div>
          </section>
          <section className="sec" id="charge">
            <h2 className="h2" style={{ maxWidth: "20ch" }}>
              We don&apos;t charge per seat.
            </h2>
            <p className="sub" style={{ marginTop: "18px" }}>
              You pay for two things: call paths and phone numbers. Every user and every feature is included. Your partner rate is shared after a short call.
            </p>
            <p className="billfree">
              <span className="bfi" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>
                That&apos;s how we charge you. How you charge your customers is up to you:{' '}
                <b>
                  per seat
                </b>
                ,{' '}
                <b>
                  per path
                </b>
                {' '}or{' '}
                <b>
                  one flat price
                </b>
                .
              </span>
            </p>
            <div className="charge3">
              <div className="chg">
                <span className="chgic" style={{ background: "#E6EFFA" }} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0157A3" strokeWidth="2" strokeLinecap="round">
                    <path d="M4 7h16M4 12h16M4 17h10" />
                  </svg>
                </span>
                <span className="chgtag pay">
                  You pay for
                </span>
                <h3>
                  Call paths
                </h3>
                <p>
                  The number of calls your customers can be on at the same time.
                </p>
              </div>
              <div className="chg">
                <span className="chgic" style={{ background: "#EFEBFD" }} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5B3FD9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9h14M5 15h14M10 3 8 21M16 3l-2 18" />
                  </svg>
                </span>
                <span className="chgtag pay">
                  You pay for
                </span>
                <h3>
                  Phone numbers
                </h3>
                <p>
                  Each number you port over or add for a customer.
                </p>
              </div>
              <div className="chg inc">
                <span className="chgic" style={{ background: "#DDF1E4" }} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F7A44" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="chgtag free">
                  Included
                </span>
                <h3>
                  Everything else
                </h3>
                <p>
                  Unlimited users, Grace&apos;s AI minutes, apps, texting, video, fax and call insights.
                </p>
              </div>
            </div>
            <div className="sizer">
              <div className="szl">
                <h3>
                  How many call paths would your base need?
                </h3>
                <p className="szp">
                  You need one call path for each call happening at the same moment. If you sell UCaaS today, your platform reports this as peak active calls.
                </p>
                <div className="ctl">
                  <div className="ctop">
                    <label htmlFor="seatsP">
                      Seats across your base
                    </label>
                    <b>
                      {v.seatsLabel}
                    </b>
                  </div>
                  <input id="seatsP" type="range" min="50" max="5000" step="50" value={v.seats} onChange={v.setSeats} />
                  <div className="chips">
                    {v.seatOpts2.map((o, i2) => (
                      <Fragment key={i2}>
                        <button type="button" className={`chip sm ${o.cls}`} onClick={o.pick}>
                          {o.label}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div className="ctl">
                  <div className="ctop">
                    <label htmlFor="peakN">
                      Peak active calls
                    </label>
                    <input id="peakN" className="pkin" type="number" min="1" max="2000" value={v.peak} onChange={v.setPeakN} aria-describedby="peakHint" />
                  </div>
                  <input id="peakP" type="range" min="1" max="500" step="1" value={v.peakR} onChange={v.setPeak} aria-label="Peak active calls" />
                  <p className="pkhint" id="peakHint">
                    The most calls your whole base had at once last month. Not sure? We start at about 1 for every 20 seats.
                  </p>
                </div>
              </div>
              <div className="szr">
                <div className="szrow">
                  <span className="szn">
                    {v.seatsLabel}
                  </span>
                  <span className="szt">
                    seats across your base
                  </span>
                </div>
                <div className="szbar">
                  <span style={{ width: "100%", background: "#C9D0D8" }} />
                </div>
                <div className="szrow" style={{ marginTop: "22px" }}>
                  <span className="szn" style={{ color: "#0157A3" }}>
                    {v.basePaths}
                  </span>
                  <span className="szt">
                    call paths you&apos;d need on UponAi, one per peak active call
                  </span>
                </div>
                <div className="szbar">
                  <span style={{ width: v.pathW, background: "linear-gradient(90deg,#1668B5,#0E7C7B,#46B05B)" }} />
                </div>
                <div className="szfoot">
                  <span>
                    That&apos;s about {v.ratio} seats for every call path. We confirm your peak active calls and share your rate on the partner call.
                  </span>
                  <a className="btn" href="#apply">
                    Apply to see your price
                  </a>
                </div>
              </div>
            </div>
            <div className="uchead">
              <div>
                <h3 className="exh" style={{ marginTop: "0" }}>
                  Where per-seat pricing hurts most
                </h3>
                <p className="sub" style={{ marginTop: "8px" }}>
                  Example ratios. Some customers have lots of phones and few calls at once. Pick one.
                </p>
              </div>
              <div className="uctabs" role="tablist" aria-label="Customer type">
                {v.ucTabs.map((t, i3) => (
                  <Fragment key={i3}>
                    <button type="button" role="tab" className={`uctab ${t.cls}`} aria-selected={t.on} onClick={t.pick}>
                      {t.label}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            <div className={`ucpanel ${v.ucCls}`}>
              <div className="ucwin" aria-hidden="true">
                <div className="ucbar">
                  <span className="mk" style={{ background: v.brand, width: "24px", height: "24px", fontSize: "12px" }}>
                    H
                  </span>
                  <b>
                    {v.uc.org}
                  </b>
                  <span className="uclive">
                    <i />
                    Live
                  </span>
                </div>
                <div className="ucbody">
                  <div className="ucphones">
                    <div className="ucsub">
                      <span>
                        Phones
                      </span>
                      <b>
                        {v.uc.seats}
                      </b>
                    </div>
                    <div className="uctiles" style={{ gridTemplateColumns: `repeat(${v.uc.cols}, minmax(0, 1fr))` }}>
                      {v.uc.tiles.map((d, i4) => (
                        <Fragment key={i4}>
                          <i className={d.c} />
                        </Fragment>
                      ))}
                    </div>
                    <div className="uclegend">
                      <span>
                        <i className="lg on" />
                        On a call
                      </span>
                      <span>
                        <i className="lg" />
                        Idle
                      </span>
                    </div>
                  </div>
                  <div className="uccalls">
                    <div className="ucsub">
                      <span>
                        Live calls
                      </span>
                      <b>
                        {v.uc.paths} of {v.uc.paths} call paths
                      </b>
                    </div>
                    <div className="uclist">
                      {v.uc.calls.map((c, i5) => (
                        <Fragment key={i5}>
                          <div className="ucrow">
                            <span className={`ucdir ${c.dc}`}>
                              {c.dir}
                            </span>
                            <span className="ucname">
                              {c.name}
                            </span>
                            <span className="uctime">
                              {c.t}
                            </span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="ucchart">
                  <div className="ucsub">
                    <span>
                      {v.uc.chartTitle}
                    </span>
                    <b>
                      Peak: {v.uc.peakLabel}
                    </b>
                  </div>
                  <div className="ucbw">
                    <div className="ucap">
                      <span>
                        {v.uc.paths} call paths cover the peak
                      </span>
                    </div>
                    <div className="ucbars">
                      {v.uc.bars.map((b, i6) => (
                        <Fragment key={i6}>
                          <div className="ucb">
                            <span className={`ucbf ${b.c}`} style={{ height: b.h, "--i": b.i } as CSSProperties} />
                            <small>
                              {b.l}
                            </small>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="ucside">
                <span className="ucfor">
                  {v.uc.kind}
                </span>
                <p className="ucdesc">
                  {v.uc.desc}
                </p>
                <div className={`ucr ${v.ucRk}`}>
                  <span className="ucrl">
                    Example ratio
                  </span>
                  <div className="ucrn">
                    <span className="ucrv">
                      <b>
                        {v.uc.ratio}
                      </b>
                      <small>
                        seats
                      </small>
                    </span>
                    <span className="ucrc" aria-hidden="true">
                      :
                    </span>
                    <span className="ucrv">
                      <b>
                        1
                      </b>
                      <small>
                        call path
                      </small>
                    </span>
                  </div>
                  <p className="ucrs">
                    {v.uc.seats} phones, {v.uc.paths} call paths
                  </p>
                </div>
                <div className="uccmp">
                  <div>
                    <span className="exl">
                      Per-seat pricing
                    </span>
                    <span className="ucold">
                      {v.uc.seats}
                    </span>
                    <span className="exu">
                      seats billed every month
                    </span>
                  </div>
                  <div>
                    <span className="exl">
                      On UponAi
                    </span>
                    <span className="ucnew">
                      {v.uc.paths}
                    </span>
                    <span className="exu">
                      call paths, set by the busiest moment
                    </span>
                  </div>
                </div>
                <p className="ucnote">
                  Everyone on the {v.uc.seats} phones still gets the app, voicemail and Grace.
                </p>
              </div>
            </div>
          </section>
          <section className={`sec pbx pb${v.pb} cs${v.cs}`} id="product" style={{ "--pb": v.pbHex, "--pbs": v.pbSoft } as CSSProperties}>
            <div className="phd">
              <h2 className="h2">
                Everything carries your name.
              </h2>
              <div className="pick" role="radiogroup" aria-label="Preview a partner brand">
                <span className="pickl">
                  Preview as
                </span>
                {v.pbOpts.map((o, i7) => (
                  <Fragment key={i7}>
                    <button type="button" className={`pko ${o.cls}`} role="radio" aria-checked={o.on} onClick={o.pick}>
                      <span className="pkd" style={{ background: o.hex }} />
                      {o.name}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            <div className="feats2">
              <div className="ft t-inv">
                <div className="ftx">
                  <h3>
                    Your invoices
                  </h3>
                  <p>
                    Bills go out from you, with your logo and the prices you set.
                  </p>
                </div>
                <div className="invc" aria-hidden="true">
                  <div className="ivhd">
                    <span className="bmk">
                      <i className="k0">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                          <path d="M4.5 10c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                          <path d="M4.5 15.5c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                        </svg>
                      </i>
                      <i className="k1">
                        <svg viewBox="0 0 24 24" fill="#fff">
                          <path d="M2.5 18.5 9 8.5l4 5.5 2.8-3.6 5.7 8.1z" />
                        </svg>
                      </i>
                      <i className="k2">
                        <svg viewBox="0 0 24 24" fill="#fff">
                          <path d="M12 2.8 17 10h-2.6l3.8 5.6H13v4.6h-2v-4.6H5.8L9.6 10H7z" />
                        </svg>
                      </i>
                    </span>
                    <span className="bnm">
                      <i className="k0">
                        Harbor Voice
                      </i>
                      <i className="k1">
                        Summit Voice
                      </i>
                      <i className="k2">
                        Pinecrest Telecom
                      </i>
                    </span>
                  </div>
                  <div className="ivto">
                    <span>
                      Invoice #1042 · Billed to
                    </span>
                    <b>
                      Northside Heating
                    </b>
                  </div>
                  <div className="ivln">
                    <span>
                      18 seats, billed per seat
                    </span>
                    <span>
                      Your price
                    </span>
                  </div>
                  <div className="ivln">
                    <span>
                      2 phone numbers
                    </span>
                    <span>
                      Your price
                    </span>
                  </div>
                  <div className="ivln">
                    <span>
                      Grace, AI receptionist
                    </span>
                    <span className="inc">
                      Included
                    </span>
                  </div>
                  <div className="ivtot">
                    <span>
                      Total due
                    </span>
                    <span>
                      Your total
                    </span>
                  </div>
                  <div className="ivft">
                    <i className="bar" style={{ width: "52%" }} />
                    <i className="bar" style={{ width: "34%" }} />
                  </div>
                </div>
                <div className="mailn" aria-hidden="true">
                  <span className="mic">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </span>
                  <span className="mtx">
                    <b>
                      billing@{v.pbDomain}
                    </b>
                    <small>
                      Your December invoice is ready
                    </small>
                  </span>
                </div>
              </div>
              <div className="ft t-app">
                <div className="ftx">
                  <h3>
                    Your app
                  </h3>
                  <p>
                    Mobile, desktop and web apps are included. Your own logo on the apps is an add-on.
                  </p>
                  <span className="addon">
                    Branded apps · add-on
                  </span>
                </div>
                <div className="hph" aria-hidden="true">
                  <div className="hscr">
                    <div className="hsbar">
                      <span>
                        9:41
                      </span>
                      <span className="isl2" />
                      <span className="sig">
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    </div>
                    <div className="hban">
                      <span className="bmk sm">
                        <i className="k0">
                          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                            <path d="M4.5 10c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                            <path d="M4.5 15.5c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                          </svg>
                        </i>
                        <i className="k1">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M2.5 18.5 9 8.5l4 5.5 2.8-3.6 5.7 8.1z" />
                          </svg>
                        </i>
                        <i className="k2">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M12 2.8 17 10h-2.6l3.8 5.6H13v4.6h-2v-4.6H5.8L9.6 10H7z" />
                          </svg>
                        </i>
                      </span>
                      <span className="hbt">
                        <b>
                          {v.pbName}
                        </b>
                        <small>
                          Grace booked a job for 2:30 PM
                        </small>
                      </span>
                      <span className="now">
                        now
                      </span>
                    </div>
                    <div className="hgrid">
                      <span className="gh" />
                      <span className="gh" />
                      <span className="gh" />
                      <span className="gh" />
                      <span className="gh" />
                      <span className="happ">
                        <span className="bmk lg">
                          <i className="k0">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                              <path d="M4.5 10c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                              <path d="M4.5 15.5c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                            </svg>
                          </i>
                          <i className="k1">
                            <svg viewBox="0 0 24 24" fill="#fff">
                              <path d="M2.5 18.5 9 8.5l4 5.5 2.8-3.6 5.7 8.1z" />
                            </svg>
                          </i>
                          <i className="k2">
                            <svg viewBox="0 0 24 24" fill="#fff">
                              <path d="M12 2.8 17 10h-2.6l3.8 5.6H13v4.6h-2v-4.6H5.8L9.6 10H7z" />
                            </svg>
                          </i>
                        </span>
                        <span className="bnm">
                          <i className="k0">
                            Harbor Voice
                          </i>
                          <i className="k1">
                            Summit Voice
                          </i>
                          <i className="k2">
                            Pinecrest Telecom
                          </i>
                        </span>
                      </span>
                      <span className="gh" />
                      <span className="gh" />
                      <span className="gh" />
                      <span className="gh" />
                      <span className="gh" />
                      <span className="gh" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="ft t-ai">
                <div className="ftx">
                  <h3>
                    Your AI receptionist
                  </h3>
                  <p>
                    Grace picks up for your customers, books jobs and warm-transfers urgent calls. They see her under your brand.
                  </p>
                  <div className="aiset">
                    <div>
                      <span>
                        Warm-transfer urgent calls
                      </span>
                      <span className="tg on" />
                    </div>
                    <div>
                      <span>
                        Customers can edit Grace
                      </span>
                      <span className="tg" />
                    </div>
                  </div>
                </div>
                <div className="callc" aria-hidden="true">
                  <div className="cchd">
                    <span className="bmk sm">
                      <i className="k0">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                          <path d="M4.5 10c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                          <path d="M4.5 15.5c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                        </svg>
                      </i>
                      <i className="k1">
                        <svg viewBox="0 0 24 24" fill="#fff">
                          <path d="M2.5 18.5 9 8.5l4 5.5 2.8-3.6 5.7 8.1z" />
                        </svg>
                      </i>
                      <i className="k2">
                        <svg viewBox="0 0 24 24" fill="#fff">
                          <path d="M12 2.8 17 10h-2.6l3.8 5.6H13v4.6h-2v-4.6H5.8L9.6 10H7z" />
                        </svg>
                      </i>
                    </span>
                    <span className="cct">
                      <b>
                        {v.pbName} AI receptionist
                      </b>
                      <small>
                        Northside Heating · main line
                      </small>
                    </span>
                    <span className="live">
                      <i />
                      On a call
                    </span>
                  </div>
                  <div className="cth">
                    <div className="cb g c2">
                      <span className="who">
                        Grace
                      </span>
                      Thanks for calling Northside Heating, this is Grace. How can I help?
                    </div>
                    <div className="cb u c3">
                      Our heat&apos;s out. Can someone come today?
                    </div>
                    <div className="cbk c4">
                      <span className="ck">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span>
                        <b>
                          Job booked
                        </b>
                        <small>
                          Today, 2:30 PM · tech on the way
                        </small>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="qt2" aria-label="From our founder">
            <div className="qgrid">
              <figure className="qfig">
                <span className="qmark" aria-hidden="true">
                  “
                </span>
                <blockquote aria-label="This isn't a generic AI shop learning telecom on your dime.">
                  {v.qWords.map((w, i8) => (
                    <Fragment key={i8}>
                      <span className={`qw ${w.c}`} style={{ opacity: w.o }} aria-hidden="true">
                        {w.t}
                      </span>
                    </Fragment>
                  ))}
                </blockquote>
                <figcaption className="qby">
                  {' '}
                  <span className="qav" aria-hidden="true">
                    BM
                  </span>
                  {' '}
                  <span className="qwho">
                    <b>
                      Bill McClain
                    </b>
                    <small>
                      Co-founder and CEO, UponAi
                    </small>
                  </span>
                  {' '}
                </figcaption>
              </figure>
              <div className="qstat">
                <div className={`qnum ${v.qtCls}`} role="img" aria-label="30 years">
                  <span className="odo big" aria-hidden="true">
                    <span className="dg">
                      <span className="strip" style={{ "--from": "0", "--to": "3", "--dl": "140ms" } as CSSProperties}>
                        <i>
                          0
                        </i>
                        <i>
                          1
                        </i>
                        <i>
                          2
                        </i>
                        <i>
                          3
                        </i>
                        <i>
                          4
                        </i>
                        <i>
                          5
                        </i>
                        <i>
                          6
                        </i>
                        <i>
                          7
                        </i>
                        <i>
                          8
                        </i>
                        <i>
                          9
                        </i>
                        <i>
                          0
                        </i>
                        <i>
                          1
                        </i>
                        <i>
                          2
                        </i>
                        <i>
                          3
                        </i>
                        <i>
                          4
                        </i>
                        <i>
                          5
                        </i>
                        <i>
                          6
                        </i>
                        <i>
                          7
                        </i>
                        <i>
                          8
                        </i>
                        <i>
                          9
                        </i>
                      </span>
                    </span>
                    <span className="dg">
                      <span className="strip" style={{ "--from": "0", "--to": "10", "--dl": "0ms" } as CSSProperties}>
                        <i>
                          0
                        </i>
                        <i>
                          1
                        </i>
                        <i>
                          2
                        </i>
                        <i>
                          3
                        </i>
                        <i>
                          4
                        </i>
                        <i>
                          5
                        </i>
                        <i>
                          6
                        </i>
                        <i>
                          7
                        </i>
                        <i>
                          8
                        </i>
                        <i>
                          9
                        </i>
                        <i>
                          0
                        </i>
                        <i>
                          1
                        </i>
                        <i>
                          2
                        </i>
                        <i>
                          3
                        </i>
                        <i>
                          4
                        </i>
                        <i>
                          5
                        </i>
                        <i>
                          6
                        </i>
                        <i>
                          7
                        </i>
                        <i>
                          8
                        </i>
                        <i>
                          9
                        </i>
                      </span>
                    </span>
                  </span>
                  <span className="qyrs">
                    years
                  </span>
                </div>
                <p className="qlab">
                  building and running phone networks
                </p>
                <p className="qnote">
                  Bill and Sean review every partner application themselves.
                </p>
              </div>
            </div>
          </section>
          <section className={`sec wsec pb${v.pb}`} id="ways" style={{ "--pb": v.pbHex } as CSSProperties}>
            <div className="whd">
              <h2 className="h2">
                Refer it, resell it or make it yours.
              </h2>
              <p className="sub">
                Same platform every way. What changes is whose name your customers see, and who sends the bill.
              </p>
            </div>
            <div className="wgrid">
              <article className="wcard w-ref">
                <div className="wvis" aria-hidden="true">
                  <div className="wchip theirs">
                    <span className="wcl">
                      On their phone
                    </span>
                    <span className="wcv">
                      <span className="umk">
                        <img className="uamark" src="/ucaas/uamark.png" width="16" height="16" alt="" aria-hidden="true" style={{ display: "block", flex: "none" }} />
                      </span>
                      <b>
                        UponAi
                      </b>
                    </span>
                  </div>
                  <div className="wchip theirs">
                    <span className="wcl">
                      On their bill
                    </span>
                    <span className="wcv">
                      <span className="umk">
                        <img className="uamark" src="/ucaas/uamark.png" width="16" height="16" alt="" aria-hidden="true" style={{ display: "block", flex: "none" }} />
                      </span>
                      <b>
                        UponAi
                      </b>
                    </span>
                  </div>
                  <div className="wlink">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
                      <path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
                    </svg>
                    Your referral link
                  </div>
                </div>
                <div className="wbody">
                  <div className="wname">
                    <h3>
                      Refer
                    </h3>
                  </div>
                  <p className="wwho">
                    For consultants and IT shops who would rather pass the lead.
                  </p>
                  <ul className="wlist">
                    <li className="off">
                      <i className="wk n" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8A94A0" strokeWidth="3" strokeLinecap="round">
                          <path d="M6 12h12" />
                        </svg>
                      </i>
                      <span>
                        Your brand on the product
                      </span>
                      <span className="sr">
                        No
                      </span>
                    </li>
                    <li className="off">
                      <i className="wk n" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8A94A0" strokeWidth="3" strokeLinecap="round">
                          <path d="M6 12h12" />
                        </svg>
                      </i>
                      <span>
                        You own the customer and the bill
                      </span>
                      <span className="sr">
                        No
                      </span>
                    </li>
                    <li className="off">
                      <i className="wk n" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8A94A0" strokeWidth="3" strokeLinecap="round">
                          <path d="M6 12h12" />
                        </svg>
                      </i>
                      <span>
                        You set the price
                      </span>
                      <span className="sr">
                        No
                      </span>
                    </li>
                  </ul>
                  <div className="wearn">
                    <span>
                      What you earn
                    </span>
                    <b>
                      A referral fee
                    </b>
                    <small>
                      Terms shared on your partner call.
                    </small>
                  </div>
                  <a className="tl" href="#apply">
                    Ask about referring{' '}
                    <span>
                      →
                    </span>
                  </a>
                </div>
              </article>
              <article className="wcard w-res">
                <div className="wvis" aria-hidden="true">
                  <div className="wchip theirs">
                    <span className="wcl">
                      On their phone
                    </span>
                    <span className="wcv">
                      <span className="umk">
                        <img className="uamark" src="/ucaas/uamark.png" width="16" height="16" alt="" aria-hidden="true" style={{ display: "block", flex: "none" }} />
                      </span>
                      <b>
                        UponAi
                      </b>
                    </span>
                  </div>
                  <div className="wchip mine">
                    <span className="wcl">
                      On their bill
                    </span>
                    <span className="wcv">
                      <span className="bmk sm">
                        <i className="k0">
                          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                            <path d="M4.5 10c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                            <path d="M4.5 15.5c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                          </svg>
                        </i>
                        <i className="k1">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M2.5 18.5 9 8.5l4 5.5 2.8-3.6 5.7 8.1z" />
                          </svg>
                        </i>
                        <i className="k2">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M12 2.8 17 10h-2.6l3.8 5.6H13v4.6h-2v-4.6H5.8L9.6 10H7z" />
                          </svg>
                        </i>
                      </span>
                      <b>
                        {v.pbName}
                      </b>
                    </span>
                    <em>
                      You
                    </em>
                  </div>
                </div>
                <div className="wbody">
                  <div className="wname">
                    <h3>
                      Resell
                    </h3>
                  </div>
                  <p className="wwho">
                    For providers who want to sell UponAi under the UponAi name.
                  </p>
                  <ul className="wlist">
                    <li className="off">
                      <i className="wk n" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8A94A0" strokeWidth="3" strokeLinecap="round">
                          <path d="M6 12h12" />
                        </svg>
                      </i>
                      <span>
                        Your brand on the product
                      </span>
                      <span className="sr">
                        No
                      </span>
                    </li>
                    <li className="on">
                      <i className="wk y" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </i>
                      <span>
                        You own the customer and the bill
                      </span>
                      <span className="sr">
                        Yes
                      </span>
                    </li>
                    <li className="on">
                      <i className="wk y" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </i>
                      <span>
                        You set the price
                      </span>
                      <span className="sr">
                        Yes
                      </span>
                    </li>
                  </ul>
                  <div className="wearn">
                    <span>
                      What you earn
                    </span>
                    <b>
                      Your price minus your partner rate
                    </b>
                  </div>
                  <a className="tl" href="#apply">
                    Ask about reselling{' '}
                    <span>
                      →
                    </span>
                  </a>
                </div>
              </article>
              <article className="wcard w-wl feat">
                <div className="wvis" aria-hidden="true">
                  <div className="wchip mine">
                    <span className="wcl">
                      On their phone
                    </span>
                    <span className="wcv">
                      <span className="bmk sm">
                        <i className="k0">
                          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                            <path d="M4.5 10c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                            <path d="M4.5 15.5c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                          </svg>
                        </i>
                        <i className="k1">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M2.5 18.5 9 8.5l4 5.5 2.8-3.6 5.7 8.1z" />
                          </svg>
                        </i>
                        <i className="k2">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M12 2.8 17 10h-2.6l3.8 5.6H13v4.6h-2v-4.6H5.8L9.6 10H7z" />
                          </svg>
                        </i>
                      </span>
                      <b>
                        {v.pbName}
                      </b>
                    </span>
                    <em>
                      You
                    </em>
                  </div>
                  <div className="wchip mine">
                    <span className="wcl">
                      On their bill
                    </span>
                    <span className="wcv">
                      <span className="bmk sm">
                        <i className="k0">
                          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                            <path d="M4.5 10c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                            <path d="M4.5 15.5c2.5-3 5-3 7.5 0s5 3 7.5 0" />
                          </svg>
                        </i>
                        <i className="k1">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M2.5 18.5 9 8.5l4 5.5 2.8-3.6 5.7 8.1z" />
                          </svg>
                        </i>
                        <i className="k2">
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d="M12 2.8 17 10h-2.6l3.8 5.6H13v4.6h-2v-4.6H5.8L9.6 10H7z" />
                          </svg>
                        </i>
                      </span>
                      <b>
                        {v.pbName}
                      </b>
                    </span>
                    <em>
                      You
                    </em>
                  </div>
                </div>
                <div className="wbody">
                  <div className="wname">
                    <h3>
                      White label
                    </h3>
                    <span className="wtag">
                      You are here
                    </span>
                  </div>
                  <p className="wwho">
                    For UCaaS providers who want it to be their own product.
                  </p>
                  <ul className="wlist">
                    <li className="on">
                      <i className="wk y" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </i>
                      <span>
                        Your brand on the product
                      </span>
                      <span className="sr">
                        Yes
                      </span>
                    </li>
                    <li className="on">
                      <i className="wk y" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </i>
                      <span>
                        You own the customer and the bill
                      </span>
                      <span className="sr">
                        Yes
                      </span>
                    </li>
                    <li className="on">
                      <i className="wk y" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </i>
                      <span>
                        You set the price
                      </span>
                      <span className="sr">
                        Yes
                      </span>
                    </li>
                  </ul>
                  <div className="wearn">
                    <span>
                      What you earn
                    </span>
                    <b>
                      Your price minus your partner rate
                    </b>
                  </div>
                  <a className="btn" href="#apply">
                    Apply to partner
                  </a>
                </div>
              </article>
            </div>
          </section>
          <section className="apply" id="apply">
            <div className="apl">
              <h2>
                Apply to become a partner.
              </h2>
              <p>
                A few quick questions. We send an NDA as soon as you apply, then Bill or Sean reviews your application and books your call.
              </p>
              <ol className="apsteps">
                <li>
                  <span>
                    1
                  </span>
                  <div>
                    <b>
                      Apply
                    </b>
                    About a minute.
                  </div>
                </li>
                <li>
                  <span>
                    2
                  </span>
                  <div>
                    <b>
                      Sign the NDA
                    </b>
                    It lands in your inbox right after you apply.
                  </div>
                </li>
                <li>
                  <span>
                    3
                  </span>
                  <div>
                    <b>
                      Partner call and review
                    </b>
                    With Bill or Sean. We confirm you&apos;re a UCaaS provider, for example with your FCC Form 499.
                  </div>
                </li>
                <li>
                  <span>
                    4
                  </span>
                  <div>
                    <b>
                      Get your pricing
                    </b>
                    Plus a login to the partner calculator.
                  </div>
                </li>
              </ol>
            </div>
            <div className="apf">
              <div className="apfh">
                <span className="apft">
                  <i />
                  Partner application
                </span>
                <span className="apfc">
                  About a minute
                </span>
              </div>
              {v.notSent && (
                <>
                <div className="fq">
                  <span className="fql">
                    Do you resell UCaaS today?
                  </span>
                  <div className="fopts">
                    <button type="button" className={`fopt ${v.yesCls}`} onClick={v.pickYes}>
                      Yes, I&apos;m a UCaaS provider
                    </button>
                    <button type="button" className={`fopt ${v.noCls}`} onClick={v.pickNo}>
                      No, I need phones for my business
                    </button>
                  </div>
                  {v.noPick && (
                    <>
                    <span className="ffine">
                      Pick one to continue. It takes about a minute.
                    </span>
                    </>
                  )}
                </div>
                {v.isNo && (
                  <>
                  <div className="fnote">
                    <b>
                      UponAi partners sell to businesses like yours.
                    </b>
                    <span>
                      Take a look at our business phone system instead.
                    </span>
                    <a className="tl" href="https://uponai.com/">
                      See the business phone system{' '}
                      <span>
                        →
                      </span>
                    </a>
                  </div>
                  </>
                )}
                {v.isYes && (
                  <>
                  <div className="fq">
                    <label className="fql" htmlFor="furl">
                      Company website
                    </label>
                    <input id="furl" className="fin" type="url" placeholder="yourcompany.com" value={v.fUrl} onChange={v.setUrl} />
                  </div>
                  <div className="fq two">
                    <div>
                      <label className="fql" htmlFor="fname">
                        Your name
                      </label>
                      <input id="fname" className="fin" type="text" placeholder="First and last name" value={v.fName} onChange={v.setName} />
                    </div>
                    <div>
                      <label className="fql" htmlFor="femail">
                        Work email
                      </label>
                      <input id="femail" className="fin" type="email" placeholder="you@yourcompany.com" value={v.fEmail} onChange={v.setEmail} />
                    </div>
                  </div>
                  <div className="fq two">
                    <div>
                      <label className="fql" htmlFor="fseats">
                        Seats across your base
                      </label>
                      <input id="fseats" className="fin" type="number" min="1" placeholder="1500" value={v.fSeatsV} onChange={v.setFSeats} />
                    </div>
                    <div>
                      <label className="fql" htmlFor="fpeak">
                        Peak active calls last month
                      </label>
                      <input id="fpeak" className="fin" type="number" min="1" placeholder="60" value={v.fPeakV} onChange={v.setFPeak} />
                    </div>
                  </div>
                  {v.formErr && (
                    <>
                    <p className="ferr">
                      Please fill in your website, name, work email and peak active calls.
                    </p>
                    </>
                  )}
                  <TurnstileField onTokenChange={this.setCaptcha} />
                  {st.submitErr && <p className="ferr" role="alert">{st.submitErr}</p>}
                  <button type="button" className="btn fsend" onClick={v.send} disabled={st.sending}>
                    {st.sending ? 'Sending...' : 'Send application'}
                  </button>
                  <p className="ffine">
                    No marketing emails. We only use this to review your application.
                  </p>
                  </>
                )}
                </>
              )}
              {v.sent && (
                <>
                <div className="fdone">
                  <span className="fok" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <h3>
                    Thanks, {v.firstName}. Check your inbox for our NDA.
                  </h3>
                  <p>
                    We sent it to {v.fEmail}. Once it&apos;s signed, Bill or Sean will review {v.fUrl} and your peak call numbers, then set up your partner call.
                  </p>
                  <a className="tl" href="https://uponai.com/">
                    Book your partner call now{' '}
                    <span>
                      →
                    </span>
                  </a>
                </div>
                </>
              )}
              <div className="apfr">
                <span className="rvav" aria-hidden="true">
                  <i style={{ background: "linear-gradient(135deg,#1668B5,#0E7C7B)" }}>
                    BM
                  </i>
                  <i style={{ background: "linear-gradient(135deg,#0E7C7B,#46B05B)" }}>
                    SH
                  </i>
                </span>
                <span className="rvtx">
                  <b>
                    Reviewed by Bill McClain or Sean Henning
                  </b>
                  <small>
                    Every application gets a real person, not a queue.
                  </small>
                </span>
              </div>
            </div>
          </section>
          <footer className={`ft2 ${v.ftCls}`}>
            <div className="ftop">
              <div className="fbrand">
                <a href="https://uponai.com/" className="flogo" aria-label="UponAi home">
                  <img className="uamark" src="/ucaas/uamark.png" width="26" height="26" alt="" aria-hidden="true" style={{ display: "block", flex: "none" }} />
                  <span className="fwm">
                    Upon
                    <span>
                      Ai
                    </span>
                  </span>
                  <span className="fpt">
                    Partners
                  </span>
                </a>
                <p>
                  White-label phone systems with an AI receptionist, built for UCaaS providers.
                </p>
                <a className="tl" href="#apply">
                  Apply to partner{' '}
                  <span>
                    →
                  </span>
                </a>
              </div>
              <nav className="fcols" aria-label="Footer">
                <div>
                  <b>
                    Partners
                  </b>
                  <a href="#charge">
                    How we charge
                  </a>
                  <a href="#product">
                    Product
                  </a>
                  <a href="#ways">
                    Ways to partner
                  </a>
                  <a href="#apply">
                    Apply
                  </a>
                </div>
                <div>
                  <b>
                    UponAi
                  </b>
                  <a href="https://uponai.com/">
                    Business phone system
                  </a>
                  <a href="https://uponai.com/">
                    Business pricing
                  </a>
                  <a href="https://uponai.com/">
                    uponai.com
                  </a>
                </div>
                <div>
                  <b>
                    Contact
                  </b>
                  <span>
                    North Chesterfield, Virginia
                  </span>
                  <a href="#apply">
                    Book a partner call
                  </a>
                </div>
              </nav>
            </div>
            <div className="fword" aria-hidden="true">
              <span className="fl" style={{ "--i": "0" } as CSSProperties}>
                U
              </span>
              <span className="fl" style={{ "--i": "1" } as CSSProperties}>
                p
              </span>
              <span className="fl" style={{ "--i": "2" } as CSSProperties}>
                o
              </span>
              <span className="fl" style={{ "--i": "3" } as CSSProperties}>
                n
              </span>
              <span className="fl g" style={{ "--i": "4" } as CSSProperties}>
                A
              </span>
              <span className="fl g" style={{ "--i": "5" } as CSSProperties}>
                i
              </span>
              <span className="fl t" style={{ "--i": "6" } as CSSProperties}>
                +
              </span>
            </div>
            <div className="fbot">
              <span>
                © 2026 UponAi. All rights reserved.
              </span>
              <span>
                Buying for your own business?{' '}
                <a href="https://uponai.com/">
                  See business pricing
                </a>
              </span>
            </div>
          </footer>
        </div>
      </div>
      </div>
    );
  }
}
