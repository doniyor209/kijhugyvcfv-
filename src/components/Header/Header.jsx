import './header.css'

function Header() {


  const toggleMenu = () => {
    document.body.classList.toggle("menu-open");

    return (
      <div>
        <header>
          <div className="container">
            <img src="./a.svg" alt="" />
            <div className="menu" onClick={toggleMenu}>
              <i className="fa-solid fa-bars"></i>
            </div>

            <nav>
              <ul>
                <li><a href="#">About us</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Work</a></li>
                <li><a href="#">News</a></li>
                <li><a href="#">Contacts</a></li>
              </ul>
            </nav>

            <div className="miniInformation">
              <div className="dfLogo">
                <i className="fa-solid fa-mobile-screen"></i>
                <div className="LogoText">
                  <h6>Call us</h6>
                  <p>(405) 555-0128</p>
                </div>
              </div>
              <div className="dfLogo">
                <i className="fa-solid fa-comments"></i>
                <div className="LogoText">
                  <h6>Talk to us</h6>
                  <p>hello@createx.com</p>
                </div>
              </div>
            </div>

          </div>
        </header>
      </div>
    )
  }
}
export default Header
