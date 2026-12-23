"use client"

import { useEffect, useState, useCallback, useRef } from "react"

interface EntranceScreenProps {
  onComplete?: () => void
}

const BOOT_LOGS = [
  "INITIALIZING SHAJAR_NODE.V6...",
  "MOUNTING EVM EXECUTION CLIENT...",
  "VERIFYING SOLIDITY CONTRACT SUITES...",
  "INVARIANT FUZZING (FOUNDRY & SLITHER)...",
  "SYNCHRONIZING ON-CHAIN PROTOCOLS...",
  "CONSENSUS VALIDATED // ALL SYSTEMS ONLINE",
]

const ENTRANCE_SEEN_KEY = "shajar_web3_entrance_seen"

export default function EntranceScreen({ onComplete }: EntranceScreenProps) {
  const [progress, setProgress] = useState(0)
  const [logIndex, setLogIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const hasTriggeredExit = useRef(false)

  const triggerExit = useCallback(() => {
    if (hasTriggeredExit.current) return
    hasTriggeredExit.current = true
    setProgress(100)
    setLogIndex(BOOT_LOGS.length - 1)
    setIsExiting(true)

    try {
      sessionStorage.setItem(ENTRANCE_SEEN_KEY, "1")
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }

    // Unlock body scroll
    if (typeof document !== "undefined") {
      document.body.style.overflow = ""
    }

    // Unmount after curtain slide finishes
    setTimeout(() => {
      setIsDone(true)
      onComplete?.()
    }, 650)
  }, [onComplete])

  useEffect(() => {
    // Only show entrance loader once per browser session
    try {
      if (sessionStorage.getItem(ENTRANCE_SEEN_KEY) === "1") {
        setIsDone(true)
        onComplete?.()
        return
      }
    } catch {
      // Continue with animation if sessionStorage is unavailable
    }

    // Lock body scroll while loader is active
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden"
    }

    const checkpoints = [
      { p: 18, log: 1, delay: 120 },
      { p: 44, log: 2, delay: 320 },
      { p: 68, log: 3, delay: 580 },
      { p: 88, log: 4, delay: 840 },
      { p: 100, log: 5, delay: 1080 },
    ]

    const timers: NodeJS.Timeout[] = []

    checkpoints.forEach(({ p, log, delay }) => {
      const t = setTimeout(() => {
        if (!hasTriggeredExit.current) {
          setProgress(p)
          setLogIndex(log)
        }
      }, delay)
      timers.push(t)
    })

    // Automatically trigger exit after sequence finishes
    const exitTimer = setTimeout(() => {
      triggerExit()
    }, 1380)
    timers.push(exitTimer)

    // Keydown listener for instant skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        e.preventDefault()
        triggerExit()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener("keydown", handleKeyDown)
      if (typeof document !== "undefined") {
        document.body.style.overflow = ""
      }
    }
  }, [triggerExit])

  if (isDone) return null

  // Format progress as 2-digit number (e.g. "04", "42", "100")
  const formattedProgress = progress < 10 ? `0${progress}` : `${progress}`

  return (
    <div
      className={`entrance-overlay ${isExiting ? "entrance-exiting" : ""}`}
      onClick={triggerExit}
      role="dialog"
      aria-label="System Initialization Loader"
      aria-modal="true"
    >
      <div className="entrance-modal" onClick={(e) => e.stopPropagation()}>
        {/* Retro Window Header */}
        <div className="window-header">
          <div className="entrance-header-left">
            <span className="entrance-pulsing-dot">●</span>
            <span>SHAJAR.WEB3 // EVM_BOOT_SEQUENCE</span>
          </div>
          <div className="window-controls">
            <button
              className="window-btn"
              aria-label="Minimize"
              onClick={triggerExit}
              type="button"
            >
              <span className="minimize-icon" />
            </button>
            <button
              className="window-btn"
              aria-label="Maximize"
              onClick={triggerExit}
              type="button"
            >
              <span className="maximize-icon" />
            </button>
            <button
              className="window-btn window-close"
              aria-label="Close / Skip"
              onClick={triggerExit}
              type="button"
            >
              <span className="close-icon" />
            </button>
          </div>
        </div>

        {/* Retro Window Content */}
        <div className="entrance-body">
          {/* Telemetry pill row */}
          <div className="entrance-telemetry-row">
            <span className="entrance-tag">NODE: LAHORE_PK</span>
            <span className="entrance-tag">CONSENSUS: 0x773</span>
            <span className="entrance-tag entrance-tag-accent">
              STATUS: {progress === 100 ? "ONLINE" : "INITIALIZING"}
            </span>
          </div>

          {/* Large Syne Digital Counter */}
          <div className="entrance-counter-wrap">
            <div className="entrance-counter">
              <span className="entrance-counter-num">{formattedProgress}</span>
              <span className="entrance-counter-pct">%</span>
            </div>
            <div className="entrance-counter-meta">
              <span className="entrance-meta-label">ARCHITECTURE</span>
              <span className="entrance-meta-val">SOLIDITY // NEXT.JS</span>
            </div>
          </div>

          {/* Brutalist Progress Bar */}
          <div className="entrance-progress-bar">
            <div
              className="entrance-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Terminal Log Output */}
          <div className="entrance-log-box">
            <span className="entrance-log-prompt">&gt;&gt;</span>
            <span className="entrance-log-text">{BOOT_LOGS[logIndex]}</span>
            <span className="entrance-cursor">█</span>
          </div>

          {/* Modal Footer */}
          <div className="entrance-footer">
            <span className="entrance-footer-identity">
              SHAJAR ALI // BLOCKCHAIN DEVELOPER
            </span>
            <button
              type="button"
              className="entrance-skip-btn"
              onClick={triggerExit}
              title="Skip entrance animation"
            >
              [ SKIP ↗ ]
            </button>
          </div>
        </div>
      </div>

      {/* Background hint */}
      <div className="entrance-bg-hint">
        <span>CLICK ANYWHERE OR PRESS ESC TO SKIP</span>
      </div>
    </div>
  )
}

