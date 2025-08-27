import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom' 
import './Navbar.css'
import logo from '../../assets/logo.png'
import { ShopContext } from '../../context/ShopContext'

const Navbar = () => {

    const[menu, setMenu] = useState("shop");
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const {getTotalcartItems} = useContext (ShopContext);

  return (
    <nav>
          <Link to ='/'><img src={logo} alt='logo'/></Link>
         <div  className={`nav-ul ${isMenuOpen ? 'open' : ''}`}>
            <ul>
                <li onClick={() => {setMenu("shop");setIsMenuOpen(false); }}><Link style={{textDecoration: 'none'}} to='/'>Shop</Link> {menu==="shop"? <hr/> : <></>}</li>
                <li onClick={() => {setMenu("mens"); setIsMenuOpen(false); }}><Link style={{textDecoration: 'none'}} to='/mens'>Men</Link> {menu==="mens"? <hr/> : <></>}</li>
                <li onClick={() => {setMenu("womens"); setIsMenuOpen(false); }}><Link style={{textDecoration: 'none'}} to='/womens'>Women</Link> {menu==="womens"? <hr/> : <></>}</li>
                <li onClick={() => {setMenu("kids"); setIsMenuOpen(false); }}><Link style={{textDecoration: 'none'}} to='/kids'>Kids</Link> {menu==="kids"? <hr/> : <></>}</li>
            </ul>
        </div>
        <div className="nav-login">
           <div className='navbar-menu-icon' onClick={() => setIsMenuOpen(!isMenuOpen)}> 
            <i class="fa-solid fa-bars-staggered"></i>
            </div>
            <Link to='/login'><button>Login</button></Link>
            <Link to='/login' className='nav-login-icon'><i class="fa-solid fa-user"></i></Link>
            <Link to='/cart'>
            <i class="fa-solid fa-bag-shopping"></i>
            </Link>
            <div className="nav-cart-count">{getTotalcartItems()}</div>
        </div>
    </nav>
  )
}

export default Navbar
