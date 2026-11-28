import React from 'react'
import './footer.css'
import {
    FaFacebookF,
    FaInstagram,
    FaXTwitter,
    FaYoutube
  } from "react-icons/fa6";

function Footer() {
  return (
    <div className='footer'>
        <div className="social-icons">
        <FaFacebookF />
        <FaInstagram />
        <FaXTwitter />
        <FaYoutube />
      </div>

      <div className="footer-links">

        <div>
          <a href="#">Audio Description</a>
          <a href="#">Investor Relations</a>
          <a href="#">Legal Notices</a>
        </div>

        <div>
          <a href="#">Help Center</a>
          <a href="#">Jobs</a>
          <a href="#">Cookie Preferences</a>
        </div>

        <div>
          <a href="#">Gift Cards</a>
          <a href="#">Terms of Use</a>
          <a href="#">Corporate Information</a>
        </div>

        <div>
          <a href="#">Media Center</a>
          <a href="#">Privacy</a>
          <a href="#">Contact Us</a>
        </div>

      </div>

      <button className="service-code">
        Service Code
      </button>

      <p className="copyright">
        © 1997-2026 Netflix Clone. All Rights Reserved.
      </p>

    </div>
  )
}

export default Footer
