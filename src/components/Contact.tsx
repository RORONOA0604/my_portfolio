import { useEffect, useRef, useState } from "react"
import ResumeDownload from "./ResumeDownload"
import "./Contact.css"

const emailAddress = "rajathkr3881@gmail.com"
const emailLink = `mailto:${emailAddress}`

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1.25a10.75 10.75 0 0 0-3.4 20.95c.54.1.74-.23.74-.52l-.02-2c-3.01.66-3.65-1.28-3.65-1.28-.49-1.25-1.2-1.58-1.2-1.58-.99-.68.07-.66.07-.66 1.09.08 1.66 1.12 1.66 1.12.97 1.66 2.53 1.18 3.15.9.1-.7.38-1.18.69-1.45-2.4-.27-4.92-1.2-4.92-5.32 0-1.18.42-2.14 1.11-2.9-.11-.27-.48-1.37.1-2.85 0 0 .91-.29 2.96 1.11A10.32 10.32 0 0 1 12 6.41c.91 0 1.82.12 2.68.36 2.05-1.4 2.95-1.11 2.95-1.11.59 1.48.22 2.58.11 2.85.69.76 1.11 1.72 1.11 2.9 0 4.13-2.52 5.04-4.93 5.31.39.34.73 1 .73 2.01l-.01 2.95c0 .29.19.62.74.52A10.75 10.75 0 0 0 12 1.25Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.97V9.2h2.96v9.55ZM6.45 7.89a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.86H15.8v-4.64c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.5V9.2h2.84v1.3h.04a3.12 3.12 0 0 1 2.8-1.54c3 0 3.56 1.98 3.56 4.55v5.24Z" />
    </svg>
  )
}

function EmailCard() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle")
  const resetTimer = useRef<number>(undefined)
  const copyRequest = useRef(0)

  useEffect(() => () => {
    copyRequest.current += 1
    window.clearTimeout(resetTimer.current)
  }, [])

  async function copyEmail() {
    const request = ++copyRequest.current
    window.clearTimeout(resetTimer.current)

    let result: "copied" | "error"
    try {
      await navigator.clipboard.writeText(emailAddress)
      result = "copied"
    } catch {
      result = "error"
    }

    if (request !== copyRequest.current) return
    setStatus(result)
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 2500)
  }

  return (
    <div className="contact-email" data-contact-reveal>
      <div className="contact-email-card">
        <div>
          <p className="contact-email-label">Email</p>
          <a href={emailLink}>{emailAddress}</a>
        </div>
        <button type="button" className="contact-copy" onClick={copyEmail} aria-label="Copy email address">
          {status === "copied" ? "Copied!" : "Copy"}
        </button>
      </div>
      <p className="contact-copy-status" role="status">
        {status === "copied" && <span className="contact-sr-only">Copied!</span>}
        {status === "error" && "Couldn’t copy automatically. Select and copy the email address."}
      </p>
    </div>
  )
}

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <p className="section-label contact-label">GET IN TOUCH</p>
      <h2 id="contact-title" className="contact-title">
        <span className="contact-mask"><span data-contact-line>Have something in mind?</span></span>{" "}
        <span className="contact-mask"><span data-contact-line>Let’s build it together.</span></span>
      </h2>

      <div className="contact-grid">
        <div className="contact-intro">
          <p className="contact-description" data-contact-reveal>
            I’m open to software development opportunities, exciting projects, collaborations, and meaningful conversations.
          </p>
          <div className="contact-actions" data-contact-reveal>
            <div className="contact-cta-area">
              <a className="contact-cta" href={emailLink} data-contact-cta>
                Let’s Connect
                <svg className="contact-arrow" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4.5 15.5l11-11m-9 0h9v9" />
                </svg>
              </a>
            </div>
            <ResumeDownload />
          </div>
        </div>

        <div className="contact-details">
          <p className="contact-availability" data-contact-reveal>
            <span className="contact-dot" aria-hidden="true"><span data-contact-pulse /></span>
            Open to opportunities
          </p>
          <EmailCard />
          <ul className="contact-socials" aria-label="Social profiles">
            <li data-contact-reveal>
              <a href="https://github.com/RORONOA0604" target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub <span className="contact-sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li data-contact-reveal>
              <a href="https://www.linkedin.com/in/rajath-k-r" target="_blank" rel="noopener noreferrer">
                <LinkedInIcon /> LinkedIn <span className="contact-sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
