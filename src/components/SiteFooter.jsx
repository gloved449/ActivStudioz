export default function SiteFooter() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark footer-wordmark" href="#home" aria-label="ActivStudios home">
        <span className="wordmark-mark" aria-hidden="true">A</span>
        <span>ActivStudios <span className="wordmark-period">.</span></span>
      </a>
      <p>A group of independent ideas.</p>
      <div className="footer-bottom">
        <span>© <span>{new Date().getFullYear()}</span> ActivStudios</span>
        <a href="#home">Back to top ↑</a>
        <span>Technology · Gaming · Rouge Achieve</span>
      </div>
    </footer>
  );
}
