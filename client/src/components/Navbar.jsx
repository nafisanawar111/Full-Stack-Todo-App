export default function Navbar() {
  return (
    <nav className="navbar" role="banner">
      <div className="nav-inner">
        <div className="nav-brand">
          <span className="nav-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <span className="nav-title">TodoApp</span>
        </div>
        <span className="nav-tagline">Stay organized, get things done.</span>
      </div>
    </nav>
  );
}
