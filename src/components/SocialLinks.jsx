export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      <a
        href="https://github.com/guruteja03"
        target="_blank"
        rel="noopener noreferrer"
        id="social-github"
        aria-label="GitHub profile of Vedulla Guruteja"
        className="text-white transition-all duration-200 hover:scale-110 hover:text-[#20F000]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[23px] w-[23px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1.75C6.2 1.75 1.5 6.45 1.5 12.25c0 4.64 3.01 8.57 7.18 9.96.52.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.95-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.93 1.6 2.45 1.14 3.05.87.09-.68.36-1.14.66-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.03 10.03 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.22 2.51.11 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.71.97.71 1.95 0 1.41-.01 2.54-.01 2.89 0 .28.19.61.72.5a10.506 10.506 0 0 0 7.17-9.96c0-5.8-4.7-10.5-10.5-10.5Z" />
        </svg>
      </a>

      <span aria-hidden="true" className="h-[22px] w-px bg-white/55" />

      <a
        href="https://linkedin.com/in/vedulla-guruteja"
        target="_blank"
        rel="noopener noreferrer"
        id="social-linkedin"
        aria-label="LinkedIn profile of Vedulla Guruteja"
        className="text-white transition-all duration-200 hover:scale-110 hover:text-[#20F000]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[21px] w-[21px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>
    </div>
  )
}
