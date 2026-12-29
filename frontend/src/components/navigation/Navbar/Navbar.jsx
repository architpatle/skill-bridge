import { useEffect, useState } from 'react'
import styles from './Navbar.module.css';
import { Link } from 'react-router-dom';
import { RiMenu2Fill } from "react-icons/ri";
import MobileMenu from '../MobileMenu/MobileMenu';
import Button from '../../ui/Button/Button';
import Register from '../../Register/Register';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, [])
  return (
    <>
      <nav className={`${styles.navbar}`}>

        <div className={`${styles.navbarContent} ${isScrolled ? styles.scrolled : ' '}`}>

          {/* Logo */}
          <div className={`${styles.logo} `}>
            Skill<span>Bridge</span>
          </div>

          {/* Navlinks */}
          <div className={`${styles.navLinks}  ${isScrolled ? '' : styles.navLinksNoScroll} `}>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/analyse">Analyse</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Login Button */}
          <div className={`${styles.loginBtnWrapper} `}>
            {/* <button className='btn-primary' >Login</button> */}

            <span onClick={() => { setRegisterOpen(true) }}>
              <Button value="Login" />
            </span>
          </div>

          {/* Hamburger */}
          <div className={`${styles.hamburger}`}
            onClick={() => { setMenuOpen(true) }}>
            <RiMenu2Fill size={20} />
          </div>

        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} registerOpen={registerOpen} setRegisterOpen={setRegisterOpen} />

      {/* Register Modal */}
      <Register registerOpen={registerOpen} setRegisterOpen={setRegisterOpen} />
    </>
  )
}

export default Navbar
