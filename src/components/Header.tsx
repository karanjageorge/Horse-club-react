import { FaPaperPlane } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";


function Header(){
  return(
   <header className="header">
    <div className="header-top">
        <div className="header-email">
            <span className="email-icon">
                <FaPaperPlane />
            </span>
            <p className="email-text">info@horseclub.com</p>
        </div>
        
        <div className="header-brand">
            <img src="src\assets\images\horse.png" alt="logo" width="40px" />
            <p className="brand-name">Horse club</p>
        </div>
        
        <div className="header-number">
            <span className="contact-icon">
                <FaPhone />
            </span>
            <p>+254 546 879 12</p>
        </div>
    </div>
    <div className="header-bottom">
        <nav>
            <ul className="nav-list">
                <li className="nav-list-item">
                    <a href="#home">Home</a>

                </li>
                <li className="nav-list-item">
                    <a href="#about">About</a>

                </li>
                <li className="nav-list-item">
                    <a href="#services">Services</a>

                </li>
                <li className="nav-list-item">
                    <a href="#reasons">Reasons</a>

                </li>
                <li className="nav-list-item">
                    <a href="#team">Team</a>

                </li>
                <li className="nav-list-item">
                    <a href="#blog">Blog</a>

                </li>
                
            </ul>
        </nav>
    </div>
   </header>
  )
}

export default Header;