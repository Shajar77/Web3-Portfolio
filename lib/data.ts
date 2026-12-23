export interface ProjectItem {
  id: string
  code: string
  title: string
  tag: string
  desc: string
  img: string
  url: string
}

export interface ServiceItem {
  code: string
  title: string
  category: string
  skills: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
}

export interface ExperienceItem {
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

export const PROJECTS: ProjectItem[] = [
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
    desc: "A full-stack anime NFT collectibles platform featuring gacha pulls, dynamic card store, and P2P marketplace deployed on Polygon.",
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
    desc: "Blockchain terminal for fractionalized ownership of real-world assets and programmatic yield distribution.",
    img: "/cstate.png",
    url: "https://cestate.vercel.app/",
  },
]

export const SERVICES: ServiceItem[] = [
  {
    code: "MOD_01",
    title: "Solidity & Smart Contracts",
    category: "SMART_CONTRACTS",
    skills: [
      "Solidity Contracts (ERC-20, ERC-721, ERC-1155)",
      "Tokenization, Crowdfunding & Escrow Systems",
      "DeFi & Real-World Asset (RWA) Contract Logic",
      "OpenZeppelin Standards & Access Control",
      "Gas Optimization & Storage Slot Packing",
      "Contract Deployment & Verification Workflows",
    ],
  },
  {
    code: "MOD_02",
    title: "Full-Stack dApps & Web3 UI",
    category: "EVM_ARCHITECTURE",
    skills: [
      "Full-Stack EVM Integration (Ethers.js, Viem, Wagmi)",
      "Wallet Connectivity & Transaction Workflows",
      "React, Next.js & TypeScript Web Applications",
      "Interactive Motion & Animations (GSAP)",
      "REST API & Real-Time Data Integration",
      "Responsive Design Across Desktop & Mobile",
    ],
  },
  {
    code: "MOD_03",
    title: "DeFi, NFTs & RWA Systems",
    category: "TOKENIZATION_DEFI",
    skills: [
      "RWA Fractionalization & Yield Distribution",
      "NFT Collectibles & Marketplace Mechanics",
      "Decentralized Crowdfunding Protocols",
      "EIP-712 Typed Data Signing & Attestations",
      "Multi-Network EVM & Layer 2 Deployments",
      "On-Chain Event Handling & State Sync",
    ],
  },
  {
    code: "MOD_04",
    title: "Testing, Security & Tooling",
    category: "VERIFICATION_SECURITY",
    skills: [
      "Smart Contract Testing (Foundry & Hardhat)",
      "Security Best Practices & Reentrancy Guards",
      "OpenZeppelin Ownable & AccessControl Roles",
      "Transaction Debugging & Remix Workflows",
      "Static Analysis & Pre-Deploy Checks",
      "Clean NatSpec Documentation & Runbooks",
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Computer Sciences (BSCS)",
    institution: "University of South Asia",
    period: "Sep 2021 – May 2025",
  },
  {
    degree: "Intermediate in Computer Sciences (ICS)",
    institution: "Forman Christian College",
    period: "May 2019 – July 2021",
  },
]

export const MARQUEE_ITEMS: string[] = [
  "SOLIDITY SMART CONTRACTS",
  "ETHEREUM & EVM ECOSYSTEMS",
  "DEFI & RWA PROTOCOLS",
  "NFT DEVELOPMENT (ERC-721 / 1155)",
  "HARDHAT & FOUNDRY TESTING",
  "OPENZEPPELIN SECURITY",
  "REACT & NEXT.JS INTERFACES",
  "TYPESCRIPT & GSAP MOTION",
  "GAS OPTIMIZATION",
]

export const TIMELINE: ExperienceItem[] = [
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
