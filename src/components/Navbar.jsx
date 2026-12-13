import './Navbar.css'

function Navbar() {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Counterly home">
        <span className="brand-mark" aria-hidden="true"><span /><span /></span>
        <span>counterly<span className="brand-period">.</span></span>
      </a>
      <div className="topbar-status"><span className="status-dot" /> Ready when you are</div>
    </header>
  )
}

export default Navbar
