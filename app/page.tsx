"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import EntranceScreen from "@/components/entrance-screen"

interface ProjectItem {
  id: string
  code: string
  title: string
  tag: string
  desc: string
  img: string
  url: string
}

const PROJECTS: ProjectItem[] = [
  {
    id: "fundverse",
    code: "DEPLOYMENT_01",
    title: "Fundverse Crowdfunding DApp",
    tag: "#BLOCKCHAIN #SOLIDITY #NEXTJS #HARDHAT",
    desc: "A decentralized crowdfunding protocol and Web3 dApp with verifiable on-chain campaign milestones, built with Solidity, Next.js, and Hardhat.",
    img: "/fundverse.png",
    url: "https://fundverse.vercel.app/",
  },
  {
    id: "hntrs",
    code: "DEPLOYMENT_02",
    title: "HNTRS Anime Collectibles",
    tag: "#NFT #MARKETPLACE #POLYGON #GACHA",
    desc: "A premium full-stack anime NFT collectibles platform featuring gacha pulls, dynamic card store, and P2P marketplace deployed on Polygon.",
    img: "/hntrs.png",
    url: "https://hntrs.vercel.app/",
  },
  {
    id: "rovet",
    code: "DEPLOYMENT_03",
    title: "Rovet AI Model Provenance",
    tag: "#AI_PROVENANCE #EIP712 #SOLIDITY #NEXTJS",
    desc: "On-chain AI model provenance and verification engine with cryptographic EIP-712 attestations, built with Solidity and Next.js.",
    img: "/rovet.png",
    url: "https://rovet.vercel.app/",
  },
  {
    id: "cstate",
    code: "DEPLOYMENT_04",
    title: "CSTATE Real-World Asset Terminal",
    tag: "#RWA #FRACTIONALIZED #YIELD #TERMINAL",
    desc: "Institutional-grade blockchain terminal for fractionalized ownership of real-world assets and programmatic yield distribution.",
    img: "/cstate.png",
    url: "https://cestate.vercel.app/",
  },
]

const SERVICES = [
  {
    code: "MOD_01",
    title: "Solidity & Protocol Engineering",
    category: "SMART_CONTRACTS",
    skills: [
      "Battle-Tested Solidity (ERC-20, 721, 1155, 4626)",
      "Custom Escrow & Programmable Milestone Vaults",
      "Upgradeable Contracts (UUPS & Transparent Proxies)",
      "DeFi Staking, Yield & Tokenomics Architecture",
      "Reentrancy Guards & Math Invariant Protections",
      "Gas Optimization (Yul & Storage Slot Packing)",
    ],
  },
  {
    code: "MOD_02",
    title: "Decentralized Applications (dApps)",
    category: "EVM_ARCHITECTURE",
    skills: [
      "Full-Stack EVM Integration (Viem, Wagmi, Ethers.js)",
      "Multi-Wallet Connectors (RainbowKit, Web3Modal, Privy)",
      "EIP-712 Cryptographic Attestations & Signatures",
      "Gasless Transactions & Account Abstraction (ERC-4337)",
      "Subgraphs & On-Chain Event Indexing (The Graph)",
      "Multi-Chain Deployments (Ethereum, Polygon, Arbitrum, Base)",
    ],
  },
  {
    code: "MOD_03",
    title: "DeFi & Real-World Assets (RWA)",
    category: "TOKENIZATION_DEFI",
    skills: [
      "RWA Fractionalization & Yield Distribution Terminals",
      "Decentralized Liquidity Pools & AMM Mechanics",
      "Chainlink Oracles & Proof of Reserve Feeds",
      "DAO Governance Protocols & On-Chain Voting",
      "Cross-Chain Asset Bridging Protocols",
      "Algorithmic Tokenomics & Vesting Schedules",
    ],
  },
  {
    code: "MOD_04",
    title: "Smart Contract Security & Audits",
    category: "VERIFICATION_SECURITY",
    skills: [
      "Static Analysis & Automated Auditing (Slither, Mythril)",
      "Unit & Invariant Fuzz Testing (Foundry & Hardhat)",
      "Front-Running, Sandwich & MEV Mitigation",
      "Granular Access Control (OpenZeppelin AccessControl)",
      "Emergency Circuit Breakers & Timelock Systems",
      "Pre-Audit Code Hardening & Security Runbooks",
    ],
  },
]

interface ExperienceItem {
  role: string
  company: string
  type: string
  period: string
  duration: string
  workMode: string
  logo: string
  highlights: string[]
  status: string
}

const TIMELINE: ExperienceItem[] = [
  {
    role: "Creative Frontend Developer",
    company: "AHSANZ Digital",
    type: "Full-time",
    period: "May 2026 – Present",
    duration: "8 mos",
    workMode: "Remote",
    logo: "/logos/ahsanz-logo.png",
    highlights: [
      "Developed the official frontend web platform for the Afghanistan Premier League using React.js, Next.js, TypeScript, and GSAP.",
      "Engineered responsive match schedules, team rosters, and tournament interfaces with smooth interactive animations and optimized performance.",
      "Collaborated with backend teams to integrate REST APIs and real-time tournament data across desktop and mobile devices.",
    ],
    status: "ACTIVE PROTOCOL",
  },
  {
    role: "Blockchain Developer",
    company: "REDOYA",
    type: "Full-time",
    period: "May 2025 – Apr 2026",
    duration: "1 yr",
    workMode: "On-site",
    logo: "/logos/redoya-logo.png",
    highlights: [
      "Developed, tested, and maintained Solidity smart contracts across EVM-compatible networks for production dApps including Clicks & Trades and Capital Club.",
      "Engineered full-stack dApp architectures integrating smart contracts with React.js, Next.js, Node.js, and Web3 libraries.",
      "Utilized Hardhat, Foundry, and OpenZeppelin standards to enforce contract security, optimize gas consumption, and streamline deployment pipelines.",
    ],
    status: "COMPLETED PROTOCOL",
  },
  {
    role: "Blockchain Developer",
    company: "SofTech USA",
    type: "Internship",
    period: "Oct 2024 – Mar 2025",
    duration: "6 mos",
    workMode: "On-site",
    logo: "/logos/softech-logo.png",
    highlights: [
      "Developed and deployed Solidity smart contracts for tokenization, crowdfunding, and decentralized applications on Ethereum and EVM ecosystems.",
      "Built and integrated Web3 contract workflows using Hardhat and Remix while integrating Web3 wallet connectivity into frontend interfaces.",
      "Collaborated with engineering teams using JavaScript and TypeScript to debug transactions and support smart contract testing.",
    ],
    status: "ARCHIVED PROTOCOL",
  },
]

type TerminalTab = "overview" | "stack" | "security" | "contact" | "all"

export default function Home() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [activeTab, setActiveTab] = useState<TerminalTab>("overview")
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [siteRevealed, setSiteRevealed] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shajaralii773@gmail.com")
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2500)
  }

  const isDark = resolvedTheme === "dark"

  return (
    <>
      {/* Modern Retro-Brutalist Entrance Boot Screen */}
      <EntranceScreen onComplete={() => setSiteRevealed(true)} />

      {showScrollTop && (
        <button onClick={scrollToTop} className="scroll-to-top" aria-label="Scroll to top">
          <span className="scroll-arrow">↑</span>
        </button>
      )}

      {/* Retro Navigation Header */}
        <header className={siteRevealed ? "page-enter-header" : ""}>
          <div className="header-container">
            <a href="#" className="logo" style={{ textDecoration: "none" }}>
              SHAJAR.WEB3
            </a>
            <nav className="nav-links desktop-nav" aria-label="Desktop navigation">
              <a href="#work">DEPLOYMENTS</a>
              <a href="#services">SERVICES</a>
              <a href="#journey">EXPERIENCE</a>
              <a href="#lab">TERMINAL</a>
              <a href="#contact">CONTACT</a>
            </nav>
            <div className="header-right">
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="theme-toggle-btn"
                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                title={`Switch to ${isDark ? "light" : "dark"} mode`}
              >
                <span className="theme-toggle-indicator">●</span>
                <span>{mounted ? (isDark ? "CRT_DARK ☼" : "RETRO_LIGHT ☾") : "RETRO_LIGHT ☾"}</span>
              </button>
            </div>
          </div>

          {/* Mobile & Smaller Screens Nav Items (in a line below the navbar) */}
          <nav className="mobile-subnav" aria-label="Mobile navigation">
            <div className="mobile-subnav-inner">
              <a href="#work">DEPLOYMENTS</a>
              <a href="#services">SERVICES</a>
              <a href="#journey">EXPERIENCE</a>
              <a href="#lab">TERMINAL</a>
              <a href="#contact">CONTACT</a>
            </div>
          </nav>
        </header>

        <div className="container">
          {/* Hero Section */}
          <section className="hero">
              <div className={`hero-content ${siteRevealed ? "page-enter-hero" : ""}`}>
                <p style={{ color: "var(--accent-retro)", marginBottom: "10px", fontWeight: 700 }}>
                  {"[ EVM PROTOCOL INITIALIZED // SHAJAR_NODE.V6 ]"}
                </p>
                <h1>
                  The <span>Web3 Guy</span>
                </h1>
                <p>
                  A <strong>Blockchain Developer &amp; Engineer</strong> with <strong>1+ year</strong> of production
                  experience building secure <strong>Solidity smart contracts</strong>, DeFi applications, Real-World
                  Assets (RWA), and interactive Web3 interfaces. Expertise across Ethereum, L2s, and EVM ecosystems
                  paired with React, Next.js, TypeScript, and GSAP. Based in Lahore, Pakistan.
                </p>
                <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", alignItems: "center" }}>
                  <a href="#work" className="btn-retro">
                    EXPLORE ON-CHAIN DEPLOYMENTS ↓
                  </a>
                  <a href="#contact" className="btn-retro-secondary">
                    INITIATE CONTRACT PROTOCOL →
                  </a>
                </div>
              </div>

                <div className={`window-frame ${siteRevealed ? "page-enter-window" : ""}`}>
                  <div className="window-header">
                    <span>SHAJAR_PORTRAIT.RAW</span>
                    <div className="window-controls">
                      <button className="window-btn" aria-label="Minimize">
                        <span className="minimize-icon"></span>
                      </button>
                      <button className="window-btn" aria-label="Maximize">
                        <span className="maximize-icon"></span>
                      </button>
                      <button className="window-btn window-close" aria-label="Close">
                        <span className="close-icon"></span>
                      </button>
                    </div>
                  </div>
                  <img src="/shajar-hero.jpg" alt="Shajar Ali Portrait" className="hero-image" />
                  <div
                    style={{
                      padding: "8px 14px",
                      background: "var(--surface)",
                      borderTop: "1px solid var(--border-color)",
                      fontSize: "0.75rem",
                      color: "var(--accent-retro)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.5px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span>CONSENSUS: VALIDATING [EVM]</span>
                    <span>NODE: LAHORE_PK // 0x773</span>
                  </div>
                </div>
              </section>

              {/* Stats */}
                <div className={`stats-bar ${siteRevealed ? "page-enter-stats" : ""}`}>
                  <div className="stat-item">
                    <div className="stat-val">01+</div>
                    <div className="stat-label">Year Full-Time</div>
                    <p className="stat-desc">Smart Contracts, DeFi &amp; RWA</p>
                  </div>
                  <div className="stat-item">
                    <div className="stat-val">04+</div>
                    <div className="stat-label">Flagship Protocols</div>
                    <p className="stat-desc">DeFi, RWA, NFTs &amp; Crowdfunding</p>
                  </div>
                  <div className="stat-item">
                    <div className="stat-val">100%</div>
                    <div className="stat-label">Test &amp; Audit Integrity</div>
                    <p className="stat-desc">Foundry Fuzzing &amp; Slither Audited</p>
                  </div>
                  <div className="stat-item">
                    <div className="stat-val">0</div>
                    <div className="stat-label">Critical Exploits</div>
                    <p className="stat-desc">Zero Breaches // $0 Funds Compromised</p>
                  </div>
                </div>

                {/* Deployments Section */}
                <section id="work">
                  <h2 className="section-title">On-Chain Deployments // Protocols</h2>
                  <div className="portfolio-grid">
                    {PROJECTS.map((item) => (
                      <div className="project-card" key={item.id}>
                        <div className="window-header">
                          <span>{item.code}</span>
                          <div className="window-controls">
                            <button className="window-btn" aria-label="Minimize">
                              <span className="minimize-icon"></span>
                            </button>
                            <button className="window-btn" aria-label="Maximize">
                              <span className="maximize-icon"></span>
                            </button>
                            <button className="window-btn window-close" aria-label="Close">
                              <span className="close-icon"></span>
                            </button>
                          </div>
                        </div>
                        <img src={item.img} alt={item.title} className="project-img" />
                        <div className="project-info">
                          <span className="project-tag">{item.tag}</span>
                          <h3 className="project-title">{item.title}</h3>
                          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                            {item.desc}
                          </p>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-action-link"
                          >
                            <span>LAUNCH ON-CHAIN DAPP</span>
                            <span>↗</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Marquee Banner */}
              <div className="marquee-container">
                <div className="marquee-text">
                  <span>BATTLE-TESTED SOLIDITY SMART CONTRACTS • </span>
                  <span>EVM COMPATIBLE PROTOCOLS • </span>
                  <span>DECENTRALIZED FINANCE (DEFI) • </span>
                  <span>EIP-712 CRYPTOGRAPHIC ATTESTATIONS • </span>
                  <span>RWA ASSET TOKENIZATION • </span>
                  <span>HARDHAT &amp; FOUNDRY TESTING • </span>
                  <span>IMMUTABLE LEDGER ARCHITECTURE • </span>
                  <span>SECURE SMART CONTRACT AUDITING • </span>
                  <span>HIGH-PERFORMANCE WEB3 DAPPS • </span>
                  <span>GAS OPTIMIZATION (YUL/ASSEMBLY) • </span>
                </div>
              </div>

              <div className="container">
                {/* Core Capabilities / Services Section */}
                <section id="services">
                  <h2 className="section-title">Protocol Engineering &amp; Capabilities</h2>
                  <div className="services-grid">
                    {SERVICES.map((srv) => (
                      <div className="service-card" key={srv.code}>
                        <div className="window-header">
                          <span>{srv.code} // {srv.category}</span>
                          <div className="window-controls">
                            <button className="window-btn" aria-label="Minimize">
                              <span className="minimize-icon"></span>
                            </button>
                            <button className="window-btn" aria-label="Maximize">
                              <span className="maximize-icon"></span>
                            </button>
                          </div>
                        </div>
                        <div className="service-body">
                          <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.3rem", fontWeight: 800, marginBottom: "10px" }}>
                            {srv.title}
                          </h3>
                          <ul className="service-list">
                            {srv.skills.map((skill, idx) => (
                              <li key={idx}>
                                <span className="bullet">[+]</span>
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Experience Section */}
                <section id="journey">
                  <h2 className="section-title">Professional Experience // Production Logs</h2>
                  <div className="timeline-list">
                    {TIMELINE.map((item, idx) => (
                      <div className="timeline-item-retro" key={idx}>
                        <div className="timeline-card-content">
                          <img
                            src={item.logo}
                            alt={item.company}
                            className="timeline-company-logo"
                          />
                          <div className="timeline-details">
                            <div className="timeline-header-row">
                              <div>
                                <h3 className="timeline-role-title">
                                  {item.role}
                                </h3>
                                <div className="timeline-meta-row">
                                  <span className="timeline-company-name">{item.company}</span>
                                  <span className="timeline-separator">·</span>
                                  <span className="timeline-type">{item.type}</span>
                                  <span className="timeline-separator">·</span>
                                  <span className="timeline-workmode">{item.workMode}</span>
                                </div>
                              </div>
                              <div className="timeline-period-badge">
                                <span>{item.period}</span>
                                <span className="timeline-separator">·</span>
                                <span style={{ color: "var(--accent-retro)", fontWeight: 700 }}>{item.duration}</span>
                              </div>
                            </div>
                            <ul className="timeline-bullets">
                              {item.highlights.map((bullet, bIdx) => (
                                <li key={bIdx}>
                                  <span className="timeline-bullet-marker">[&gt;]</span>
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                            <div style={{ marginTop: "14px", fontSize: "0.75rem", color: "var(--accent-retro)", fontWeight: 700 }}>
                              [ STATUS: {item.status} ]
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Terminal Section */}
                <section className="terminal-section" id="lab">
                  <div className="terminal-header">DEV_CONSOLE // PROTOCOL_INSPECTOR.SH</div>

                  <div className="terminal-commands-row">
                    <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", alignSelf: "center", marginRight: "5px" }}>
                      COMMANDS:
                    </span>
                    <button
                      onClick={() => setActiveTab("overview")}
                      className="terminal-cmd-btn"
                      style={{
                        borderColor: activeTab === "overview" ? "var(--accent-retro)" : "var(--border-color)",
                        background: activeTab === "overview" ? "var(--accent-retro)" : "var(--terminal-btn-bg)",
                        color: activeTab === "overview" ? "#000" : "var(--accent-retro)",
                      }}
                    >
                      [ 01: OVERVIEW ]
                    </button>
                    <button
                      onClick={() => setActiveTab("stack")}
                      className="terminal-cmd-btn"
                      style={{
                        borderColor: activeTab === "stack" ? "var(--accent-retro)" : "var(--border-color)",
                        background: activeTab === "stack" ? "var(--accent-retro)" : "var(--terminal-btn-bg)",
                        color: activeTab === "stack" ? "#000" : "var(--accent-retro)",
                      }}
                    >
                      [ 02: TECH_STACK ]
                    </button>
                    <button
                      onClick={() => setActiveTab("security")}
                      className="terminal-cmd-btn"
                      style={{
                        borderColor: activeTab === "security" ? "var(--accent-retro)" : "var(--border-color)",
                        background: activeTab === "security" ? "var(--accent-retro)" : "var(--terminal-btn-bg)",
                        color: activeTab === "security" ? "#000" : "var(--accent-retro)",
                      }}
                    >
                      [ 03: SECURITY_STANDARDS ]
                    </button>
                    <button
                      onClick={() => setActiveTab("contact")}
                      className="terminal-cmd-btn"
                      style={{
                        borderColor: activeTab === "contact" ? "var(--accent-retro)" : "var(--border-color)",
                        background: activeTab === "contact" ? "var(--accent-retro)" : "var(--terminal-btn-bg)",
                        color: activeTab === "contact" ? "#000" : "var(--accent-retro)",
                      }}
                    >
                      [ 04: DIRECT_CONNECT ]
                    </button>
                    <button
                      onClick={() => setActiveTab("all")}
                      className="terminal-cmd-btn"
                      style={{
                        borderColor: activeTab === "all" ? "var(--accent-retro)" : "var(--border-color)",
                        background: activeTab === "all" ? "var(--accent-retro)" : "var(--terminal-btn-bg)",
                        color: activeTab === "all" ? "#000" : "var(--accent-retro)",
                      }}
                    >
                      [ VIEW_ALL ]
                    </button>
                  </div>

                  {(activeTab === "all" || activeTab === "overview") && (
                    <div style={{ marginBottom: activeTab === "all" ? "30px" : "0" }}>
                      <div className="terminal-row">
                        <span className="prompt">{"shajar@protocol:~$"}</span>
                        <span className="command">cat overview.txt</span>
                      </div>
                      <div className="terminal-row" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <div className="output">
                          <strong style={{ color: "var(--accent-retro)" }}>&gt; IDENTITY</strong>: SHAJAR ALI (The Web3 Guy)
                        </div>
                        <div className="output">
                          <strong style={{ color: "var(--accent-retro)" }}>&gt; ROLE</strong>: Blockchain Developer &amp; Creative Frontend Engineer
                        </div>
                        <div className="output">
                          <strong style={{ color: "var(--accent-retro)" }}>&gt; SPECIALTY</strong>: Solidity Smart Contracts • DeFi Protocols • RWA • Interactive Web3 Interfaces
                        </div>
                        <div className="output">
                          <strong style={{ color: "var(--accent-retro)" }}>&gt; EXPERIENCE</strong>: 1+ Year Production Blockchain &amp; Full-Stack Web3 (Oct 2024 – Present)
                        </div>
                        <div className="output">
                          <strong style={{ color: "var(--accent-retro)" }}>&gt; EDUCATION</strong>: BSCS — University of South Asia (2021 – 2025)
                        </div>
                        <div className="output">
                          <strong style={{ color: "var(--accent-retro)" }}>&gt; LOCATION</strong>: Lahore, Pakistan [PK] • Available Globally
                        </div>
                        <div className="output">
                          <strong style={{ color: "var(--accent-retro)" }}>&gt; STATUS</strong>: <span style={{ color: "#00FF66" }}>● READY</span> // Open for Blockchain Engineering, Smart Contracts &amp; Web3 Roles
                        </div>
                      </div>
                    </div>
                  )}

                  {(activeTab === "all" || activeTab === "stack") && (
                    <div style={{ marginBottom: activeTab === "all" ? "30px" : "0" }}>
                      <div className="terminal-row">
                        <span className="prompt">{"shajar@protocol:~$"}</span>
                        <span className="command">printenv PRODUCTION_STACK</span>
                      </div>
                      <div className="terminal-row" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <div className="output">
                          <span style={{ color: "var(--accent-retro)", fontWeight: 700 }}>[BLOCKCHAIN]</span> Solidity, Ethereum, EVM, DeFi Protocols, NFTs (ERC-721 / ERC-1155), L2s, RWA
                        </div>
                        <div className="output">
                          <span style={{ color: "var(--accent-retro)", fontWeight: 700 }}>[DEVELOPMENT]</span> Smart Contract Development, Web3 Integration, Foundry, Hardhat, OpenZeppelin
                        </div>
                        <div className="output">
                          <span style={{ color: "var(--accent-retro)", fontWeight: 700 }}>[SECURITY]</span> Smart Contract Security, Gas Optimization, CEI Pattern, AccessControl
                        </div>
                        <div className="output">
                          <span style={{ color: "var(--accent-retro)", fontWeight: 700 }}>[FRONTEND]</span> React, Next.js, TypeScript, Tailwind CSS, Web3 UI Integration, GSAP
                        </div>
                      </div>
                    </div>
                  )}

                  {(activeTab === "all" || activeTab === "security") && (
                    <div style={{ marginBottom: activeTab === "all" ? "30px" : "0" }}>
                      <div className="terminal-row">
                        <span className="prompt">{"shajar@protocol:~$"}</span>
                        <span className="command">run security_checklist.sh</span>
                      </div>
                      <div className="terminal-row" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <div className="output">
                          <span style={{ color: "#00FF66", fontWeight: 700 }}>[✓]</span> <strong>Reentrancy Defense:</strong> Strict CEI Pattern (Checks-Effects-Interactions) + ReentrancyGuard
                        </div>
                        <div className="output">
                          <span style={{ color: "#00FF66", fontWeight: 700 }}>[✓]</span> <strong>Gas Optimization:</strong> 32-Byte Storage Slot Packing &amp; Custom Error Selectors (~25% gas saved)
                        </div>
                        <div className="output">
                          <span style={{ color: "#00FF66", fontWeight: 700 }}>[✓]</span> <strong>Static Analysis:</strong> Automated AST checks via Slither &amp; Invariant Fuzzing with Foundry
                        </div>
                        <div className="output">
                          <span style={{ color: "#00FF66", fontWeight: 700 }}>[✓]</span> <strong>Access Control:</strong> Granular Multi-Role Permissions (OpenZeppelin AccessControl)
                        </div>
                        <div className="output">
                          <span style={{ color: "#00FF66", fontWeight: 700 }}>[✓]</span> <strong>Audit Readiness:</strong> Complete NatSpec comments, threat models, and comprehensive test coverage
                        </div>
                      </div>
                    </div>
                  )}

                  {(activeTab === "all" || activeTab === "contact") && (
                    <div>
                      <div className="terminal-row">
                        <span className="prompt">{"shajar@protocol:~$"}</span>
                        <span className="command">./connect.sh --direct</span>
                      </div>
                      <div className="terminal-row" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                          <span className="output">&gt; EMAIL: <strong>shajaralii773@gmail.com</strong></span>
                          <button onClick={handleCopyEmail} className="btn-retro-sm">
                            {copiedEmail ? "COPIED TO CLIPBOARD!" : "COPY EMAIL"}
                          </button>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                          <span className="output">&gt; WHATSAPP: <strong>+92 321 1688059</strong></span>
                          <a
                            href="https://wa.me/923211688059"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-retro-sm"
                            style={{ textDecoration: "none" }}
                          >
                            CHAT ON WHATSAPP ↗
                          </a>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                          <span className="output">&gt; GITHUB: <strong>github.com/Shajar77</strong></span>
                          <a
                            href="https://github.com/Shajar77"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-retro-sm"
                            style={{ textDecoration: "none" }}
                          >
                            VIEW REPOSITORIES ↗
                          </a>
                        </div>
                        <div className="output" style={{ color: "var(--accent-retro)", marginTop: "6px" }}>
                          &gt; Secure communication channel ready. Awaiting instructions... <span className="cursor-blink">_</span>
                        </div>
                      </div>
                    </div>
                  )}
                </section>

                {/* Contact Section */}
                <section id="contact">
                  <h2 className="section-title">Initiate Protocol Handshake</h2>
                  <div className="contact-panel">
                    <div className="contact-grid">
                      <div className="contact-left">
                        <span
                          style={{
                            display: "inline-block",
                            background: "var(--accent-retro)",
                            color: "var(--bg-color)",
                            fontWeight: 700,
                            fontSize: "0.75rem",
                            padding: "4px 10px",
                            marginBottom: "15px",
                          }}
                        >
                          OPEN FOR PROTOCOL CONTRACTS
                        </span>
                        <h3
                          style={{
                            fontFamily: "Syne, sans-serif",
                            fontSize: "2rem",
                            fontWeight: 800,
                            marginBottom: "15px",
                            lineHeight: 1.2,
                          }}
                        >
                          Available for Smart Contract &amp; Web3 Architecture
                        </h3>
                        <p style={{ color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "25px", fontSize: "0.95rem" }}>
                          Building a decentralized protocol, institutional RWA terminal, or next-generation DeFi dApp?
                          I architect battle-tested Solidity contracts, secure tokenomics, and cryptographic Web3 frontends.
                        </p>

                        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                          <a href="mailto:shajaralii773@gmail.com" className="btn-retro">
                            SEND TRANSMISSION ↗
                          </a>
                          <a
                            href="https://wa.me/923211688059"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-retro-secondary"
                          >
                            WHATSAPP ↗
                          </a>
                        </div>
                      </div>

                      <div className="contact-right">
                        <div className="contact-item">
                          <span className="contact-label">EMAIL TRANSMISSION</span>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                            <a href="mailto:shajaralii773@gmail.com" className="contact-value">
                              shajaralii773@gmail.com
                            </a>
                            <button onClick={handleCopyEmail} className="btn-retro-sm">
                              {copiedEmail ? "COPIED!" : "COPY"}
                            </button>
                          </div>
                        </div>

                        <div className="contact-item">
                          <span className="contact-label">DIRECT MESSAGING</span>
                          <a
                            href="https://wa.me/923211688059"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-value"
                          >
                            +92 321 1688059
                          </a>
                        </div>

                        <div className="contact-item">
                          <span className="contact-label">BASE COORDINATES</span>
                          <a
                            href="https://maps.google.com/?q=Lahore+Pakistan"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-value"
                          >
                            Lahore, Pakistan [Google Maps ↗]
                          </a>
                        </div>

                        <div className="contact-item">
                          <span className="contact-label">EXTERNAL REPOSITORIES &amp; ON-CHAIN PROFILES</span>
                          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginTop: "8px" }}>
                            <a
                              href="https://github.com/Shajar77"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="contact-value"
                              style={{ fontSize: "0.95rem" }}
                            >
                              [ GITHUB ↗ ]
                            </a>
                            <a
                              href="https://www.linkedin.com/in/shajar-ali-8a3ba2364/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="contact-value"
                              style={{ fontSize: "0.95rem" }}
                            >
                              [ LINKEDIN ↗ ]
                            </a>
                            <a
                              href="https://wa.me/923211688059"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="contact-value"
                              style={{ fontSize: "0.95rem" }}
                            >
                              [ WHATSAPP ↗ ]
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Footer */}
                <footer>
                  <div className="footer-logo">
                    <p style={{ color: "var(--accent-retro)", fontSize: "0.8rem", marginBottom: "10px", fontWeight: 700 }}>
                      END_OF_PAGE // SHAJAR.ETH
                    </p>
                    <h2>
                      SHAJAR ALI
                      <br />
                      2026©
                    </h2>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ marginBottom: "20px" }}>
                      <a
                        href="https://github.com/Shajar77"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--text-primary)", textDecoration: "none", marginLeft: "20px", fontWeight: 700 }}
                      >
                        GITHUB
                      </a>
                      <a
                        href="https://www.linkedin.com/in/shajar-ali-8a3ba2364/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--text-primary)", textDecoration: "none", marginLeft: "20px", fontWeight: 700 }}
                      >
                        LINKEDIN
                      </a>
                      <a
                        href="https://wa.me/923211688059"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--text-primary)", textDecoration: "none", marginLeft: "20px", fontWeight: 700 }}
                      >
                        WHATSAPP
                      </a>
                      <a
                        href="mailto:shajaralii773@gmail.com"
                        style={{ color: "var(--text-primary)", textDecoration: "none", marginLeft: "20px", fontWeight: 700 }}
                      >
                        EMAIL
                      </a>
                    </div>
                    <p className="copyright">IMMUTABLE PROTOCOL ARCHITECTURE. ALL RIGHTS RESERVED.</p>
                  </div>
                </footer>

                {/* Bottom Brutalist System Badge */}
                <div className="footer-badge">
                  <div className="badge-content-footer">
                    <span className="badge-label">NODE:</span>
                    <span className="badge-highlight">SHAJAR.ETH</span>
                    <span className="badge-separator">→</span>
                    <span className="badge-label">DEVELOPER:</span>
                    <span className="badge-highlight">SHAJAR ALI</span>
                    <span className="badge-separator">→</span>
                    <span className="badge-label">PROTOCOL STACK:</span>
                    <span className="badge-highlight">SOLIDITY // FOUNDRY // NEXT.JS // EVM</span>
                  </div>
                </div>
              </div>
            </>
            )
}
