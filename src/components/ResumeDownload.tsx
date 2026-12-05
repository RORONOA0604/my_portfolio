import "./ResumeDownload.css"

const resumeFilename = "Rajath_K_R.pdf"

export default function ResumeDownload({ className = "" }: { className?: string }) {
  return (
    <a
      className={`resume-download ${className}`.trim()}
      href={`${import.meta.env.BASE_URL}resume/${resumeFilename}`}
      download={resumeFilename}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round">
        <path className="resume-download-arrow" d="M10 3v9m-3-3 3 3 3-3" />
        <path d="M4 12.5V16h12v-3.5" />
      </svg>
      Download Resume
    </a>
  )
}
