import {Component} from 'react'
import {Link} from 'react-router-dom'
import {
  FaInstagram,
  FaTwitter,
  FaPinterestSquare,
  FaFacebookSquare,
} from 'react-icons/fa'

import './index.css'

export default function Footer() {
  return (
    <footer>
      <div className="footer-img-container">
        <img
          src="https://res.cloudinary.com/deejwsc4b/image/upload/v1781005048/footer_logo_kjsz4k.png"
          alt="website-footer-logo"
        />
        <p className="login-tasty footer-login-tasty">Tasty Kitchen</p>
      </div>
      <p className="footer-contact-us">
        The only thing we are serious about is food.
        <br />
        Contact us on
      </p>
      <div className="footer-icons-container">
        <Link to="" className="link-edit">
          <FaPinterestSquare
            testid="pintrest-social-icon"
            size={48}
            color="#FFFFFF"
          />
        </Link>
        <Link to="" className="link-edit">
          <FaInstagram
            testid="instagram-social-icon"
            size={48}
            color="#FFFFFF"
          />
        </Link>
        <Link to="" className="link-edit">
          <FaTwitter testid="twitter-social-icon" size={48} color="#FFFFFF" />
        </Link>
        <Link to="" className="link-edit">
          <FaFacebookSquare
            testid="facebook-social-icon"
            size={48}
            color="#FFFFFF"
          />
        </Link>
      </div>
    </footer>
  )
}
