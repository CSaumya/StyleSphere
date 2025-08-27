import React from 'react'
import './Footer.css'
import logo from '../../assets/logo.png'
import insta_icon from '../../assets/instagram_icon.png'
import pin_icon from '../../assets/pintrest_icon.png'
import whatsapp_icon from '../../assets/whatsapp_icon.png'
import { Link } from 'react-router-dom' 


const Footer = () => {
  return (
    <div className='footer'>
          <div className="footer-logo">
            <Link to= '/'><img src={logo} alt="" /></Link>
            </div>  
            <ul className="footer-links">
                <li>Company</li>
                <li>Product</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </ul>  
            <div className="footer-social-icons">
                <div className="footer-icons-container">
                    <img src={insta_icon} alt="" />
                </div>
                <div className="footer-icons-container">
                    <img src={whatsapp_icon} alt="" />
                </div>
                <div className="footer-icons-container">
                    <img src={pin_icon} alt="" />
                </div>
            </div>
            <div className="footer-copyright">
                <hr />
                <p>Copyright @ 2025 -  All Rights Are Reserved.</p>
            </div>
    </div>
  )
}

export default Footer
