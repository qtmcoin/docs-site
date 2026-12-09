import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const features = [
  {
    num: '01',
    title: 'Start Mining',
    description: 'CPU-only mining. No special hardware required. Any modern computer earns QTM.',
    link: '/docs/getting-started/mining',
    audience: 'Miner',
  },
  {
    num: '02',
    title: 'Get a Wallet',
    description: 'Download the desktop wallet to store, send, and receive QTM. Cross-platform.',
    link: 'https://github.com/qtmcoin/qtmcoin-wallet',
    audience: 'Everyone',
  },
  {
    num: '03',
    title: 'Build from Source',
    description: 'Clone, compile, and run qtmcoin with Rust nightly. Linux, macOS, Windows.',
    link: '/docs/getting-started/build',
    audience: 'Developer',
  },
  {
    num: '04',
    title: 'Run a Node',
    description: 'Start a local dev node or connect to mainnet. JSON-RPC on port 9944.',
    link: '/docs/getting-started/run-a-node',
    audience: 'Operator',
  },
];

const highlights = [
  { value: 'FIPS 205', label: 'Signatures', detail: 'NIST PQC Standard' },
  { value: 'FIPS 202', label: 'Hash Function', detail: 'SHA-3 Keccak' },
  { value: '100%', label: 'CPU Mineable', detail: 'No ASICs · No GPUs' },
  { value: '0%', label: 'Premine', detail: 'Fair Launch' },
];

const reasons = [
  {
    title: 'Quantum computers break ECDSA',
    desc: 'Every blockchain using ECDSA signatures is at risk. qtmcoin uses NIST-standardized hash-based signatures with no algebraic attack surface.',
  },
  {
    title: 'Lattice schemes carry unknown risk',
    desc: 'Most "post-quantum" projects rely on lattice assumptions only decades old. Hash-based security has centuries of cryptanalysis behind it.',
  },
  {
    title: 'CPU mining keeps it fair',
    desc: 'No ASIC farms, no GPU cartels. The network is secured by ordinary hardware, keeping decentralization real rather than theoretical.',
  },
];

function OrbitalSVG() {
  return (
    <svg className="hero-orbital" width="600" height="300" viewBox="0 0 600 300" fill="none">
      <ellipse cx="300" cy="150" rx="280" ry="80" transform="rotate(-6 300 150)"
        stroke="#00e5a0" strokeWidth="0.6" opacity="0.3" />
      <ellipse cx="300" cy="150" rx="250" ry="100" transform="rotate(10 300 150)"
        stroke="#00c8ff" strokeWidth="0.4" opacity="0.15" />
      <ellipse cx="300" cy="150" rx="290" ry="60" transform="rotate(-18 300 150)"
        stroke="#00e5a0" strokeWidth="0.3" opacity="0.1" />
      <circle cx="45" cy="135" r="3" fill="#00e5a0" opacity="0.5" />
      <circle cx="555" cy="145" r="2.5" fill="#00c8ff" opacity="0.4" />
      <circle cx="180" cy="70" r="2" fill="#00e5a0" opacity="0.3" />
      <circle cx="440" cy="230" r="2" fill="#00c8ff" opacity="0.3" />
    </svg>
  );
}

function Hero() {
  return (
    <div className="hero-section">
      <OrbitalSVG />
      <h1 className="hero-title"><span>qtmcoin</span></h1>
      <p className="hero-tagline">Post-Quantum · Hash-Based · Lattice-Free</p>
      <p className="hero-description">
        The first Layer-1 blockchain built entirely on hash-based cryptography.
        CPU-mined. Fair launch. Zero lattice dependency.
      </p>
      <div className="hero-buttons">
        <Link className="hero-btn hero-btn--primary" to="/docs/getting-started/mining">
          Start Mining
        </Link>
        <Link className="hero-btn hero-btn--secondary" href="https://github.com/qtmcoin/qtmcoin-wallet">
          Download Wallet
        </Link>
      </div>
      <a href="#subscribe" className="hero-stay-updated">Stay updated →</a>
    </div>
  );
}

function Highlights() {
  return (
    <div className="highlights-section">
      <div className="highlights-grid">
        {highlights.map((h, i) => (
          <div className="highlight-item" key={i}>
            <div className="highlight-value">{h.value}</div>
            <div className="highlight-label">{h.label}</div>
            <div className="highlight-detail">{h.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WhySection() {
  return (
    <div className="why-section">
      <div className="why-header">
        <div className="why-label">Why qtmcoin</div>
        <h2 className="why-title">The quantum threat is not hypothetical</h2>
      </div>
      <div className="why-grid">
        {reasons.map((r, i) => (
          <div className="why-card" key={i}>
            <h3 className="why-card-title">{r.title}</h3>
            <p className="why-card-desc">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Subscribe() {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('https://www.qtmcoin.com/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus('ok');
      setEmail('');
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="subscribe-section" id="subscribe">
      <div className="subscribe-inner">
        <div className="subscribe-label">Stay Updated</div>
        <h2 className="subscribe-title">Don't miss the genesis block</h2>
        <p className="subscribe-desc">
          Subscribe to get notified about mainnet launch, mining updates, and project milestones.
        </p>
        <form className="subscribe-form" onSubmit={handleSubmit}>
          <div className="subscribe-input-wrap">
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'sending' || status === 'ok'}
              className="subscribe-input"
            />
            <button
              type="submit"
              disabled={status === 'sending' || status === 'ok'}
              className="subscribe-btn"
            >
              {status === 'sending' ? '...' : status === 'ok' ? 'Subscribed' : status === 'error' ? 'Retry' : 'Subscribe'}
            </button>
          </div>
          {status === 'ok' && (
            <p className="subscribe-success">Thank you for subscribing. We'll keep you posted.</p>
          )}
          {status === 'error' && (
            <p className="subscribe-error">Something went wrong. Please try again.</p>
          )}
        </form>
      </div>
    </div>
  );
}

function Features() {
  return (
    <div className="features-section">
      <div className="features-header">
        <div className="features-label">Documentation</div>
        <h2 className="features-title">Start building with qtmcoin</h2>
      </div>
      <div className="features-grid">
        {features.map((f) => (
          <Link className="feature-card" key={f.num} to={f.link}>
            <div className="feature-audience">{f.audience}</div>
            <div className="feature-number">{f.num}</div>
            <div className="feature-name">{f.title}</div>
            <div className="feature-desc">{f.description}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function QuickStart() {
  const commands = `git clone https://github.com/qtmcoin/qtmcoin.git
cd qtmcoin
cargo build --release
./target/release/qtmcoin-node --dev --base-path ./qtmcoin-data`;

  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(commands);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="quickstart-section">
      <div className="quickstart-header">
        <div className="quickstart-label">Quick Start</div>
        <h2 className="quickstart-title">Up and running in 60 seconds</h2>
      </div>
      <div className="quickstart-terminal">
        <div className="quickstart-titlebar">
          <div className="quickstart-dot quickstart-dot--red" />
          <div className="quickstart-dot quickstart-dot--yellow" />
          <div className="quickstart-dot quickstart-dot--green" />
          <span className="quickstart-label-text">terminal</span>
          <button className="quickstart-copy" onClick={handleCopy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
        <div className="quickstart-body">
          <div className="quickstart-line">$ git clone https://github.com/qtmcoin/qtmcoin.git</div>
          <div className="quickstart-line">$ cd qtmcoin</div>
          <div className="quickstart-line">$ cargo build --release</div>
          <div className="quickstart-line--dim" style={{marginTop: '4px'}}>
            {'   '}Compiling qtmcoin-node v0.1.0
          </div>
          <div className="quickstart-line--accent">
            {'    '}Finished `release` profile
          </div>
          <div className="quickstart-line" style={{marginTop: '8px'}}>
            $ ./target/release/qtmcoin-node --dev --base-path ./qtmcoin-data
          </div>
          <div className="quickstart-line--dim">
            {'   '}Initializing genesis block...
          </div>
          <div className="quickstart-line--dim">
            {'   '}Node started on 127.0.0.1:9944
          </div>
          <div className="quickstart-line--accent">
            {'   '}Ready to mine. Waiting for peers...
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      title="Documentation"
      description="qtmcoin — Post-Quantum, Hash-Based, Lattice-Free blockchain documentation"
    >
      <Hero />
      <Highlights />
      <WhySection />
      <Subscribe />
      <Features />
      <QuickStart />
    </Layout>
  );
}
