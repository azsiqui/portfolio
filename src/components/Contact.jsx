function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-inner">
        <div className="contact-divider"></div>

        <h3 className="contact-title">Find me here:</h3>

        <div className="contact-icons">
          <a
            href="https://github.com/azsiqui"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" className="icon">
              <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.55-3.87-1.55-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.19a10.9 10.9 0 0 1 5.79 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.59.23 2.77.11 3.06.74.81 1.18 1.85 1.18 3.11 0 4.43-2.7 5.4-5.28 5.69.42.36.79 1.07.79 2.15v3.19c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5z" />
            </svg>
          </a>

          <a
            href="https://x.com/BasEkShaam"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            <svg viewBox="0 0 24 24" className="icon">
              <path d="M18.24 2H21l-6.1 6.97L22 22h-5.6l-4.4-6.4L6.6 22H3.8l6.5-7.43L2 2h5.7l4 5.9L18.24 2z" />
            </svg>
          </a>

          <a
            href="https://linkedin.com/in/azsiqui"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" className="icon">
              <path d="M4.98 3.5C3.34 3.5 2 4.85 2 6.5s1.34 3 2.98 3h.02c1.65 0 2.98-1.35 2.98-3s-1.33-3-2.98-3zM2.4 21.5h5.17V9.9H2.4v11.6zM9.8 9.9h4.96v1.58h.07c.69-1.31 2.38-2.7 4.9-2.7 5.24 0 6.21 3.45 6.21 7.93v4.79h-5.18v-4.25c0-1.01-.02-2.32-1.42-2.32-1.42 0-1.64 1.11-1.64 2.25v4.32H9.8V9.9z" />
            </svg>
          </a>
        </div>

        <p className="contact-mail">
          Or send me a{" "}
          <a href="mailto:og.fo@outlook.com">love letter</a>
        </p>

        <div className="contact-divider"></div>
      </div>
    </section>
  );
}

export default Contact;

