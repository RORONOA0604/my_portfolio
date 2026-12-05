import "./Contact.css"

function backToTop() {
  document.getElementById("page-start")?.focus({ preventScroll: true })
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" })
}

export default function Footer() {
  return (
    <footer className="contact-footer">
      <div className="contact-footer-rule" aria-hidden="true" data-contact-footer-rule />
      <div className="contact-footer-row">
        <p>Designed &amp; Developed by Rajath K R</p>
        <button type="button" className="contact-top" onClick={backToTop}>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  )
}
