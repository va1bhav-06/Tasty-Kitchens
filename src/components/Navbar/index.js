import {Link} from 'react-router-dom'
import './index.css'

const Navbar = () => (
  <nav>
    <Link to="/" className="navbar-logo-link link-edit">
      <img
        className="navbar-logo"
        src="https://res.cloudinary.com/deejwsc4b/image/upload/v1780921259/logo_img_bct5hb.png"
        alt=""
      />
      <p className="login-tasty">Tasty Kitchens</p>
    </Link>
    <ul className="navbar-list">
      <li>
        <Link to="/" className="link-edit">
          Home
        </Link>
      </li>
      <li>
        <Link to="/cart" className="link-edit">
          Cart
        </Link>
      </li>
      <li>
        <button type="button" className="logout-btn">
          Logout
        </button>
      </li>
    </ul>
  </nav>
)

export default Navbar
