import instagram from "../images/in.png"
import facebook from "../images/fb.png"

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Footer Content Sections */}
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section">
            <h4>About</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <p>we are a team of passionate designers and watch enthusiasts dedicated to creating unique timepieces</p>
              <li><a href="#team">Our Team</a></li>
              <p>we are a team of passionate designers and watch enthusiasts dedicated to creating unique timepieces</p>
              <li><a href="#careers">Careers</a></li>
              <p>we are always looking for talented individuals to join our team</p>
            </ul>
          </div>

          {/* Social Links Section */}
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><img src={facebook} alt="" />facebook</a>
              <br />
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><img src={instagram} alt="instagram" />Instagram</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
              
            </div> <br />
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p className="form-label">Email: info@elviswatches.com</p> 
              <p className="form-label">Phone: +1 (555) 123-4567</p> 
              <p className="form-label">Address: 123 Tomboya Street, Timeville</p>
              <p className="form-label">Instagram: @E.watches</p> 
              <p className="form-label">Business Hours: Mon-Fri 9am - 6pm</p> 


            </div>
          </div>
          {/*adding a map location that shows our store on google maps */}
          <div className="footer-section">

            <h4>Our Location</h4>
            <p>123 Tomboya Street, Timeville</p>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184295545949!2d-73.987577!3d40.758022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x7d6a9b6f0e6b6f6a!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus" width="400" height="300" style={{ border: 0 }} allowFullScreen="" loading="lazy"></iframe>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Elvis Designer Watches. All rights reserved.</p>
        </div>
      </div>
      <marquee behavior="scroll" direction="left" className="bg-light text-dark
      ">𝕊𝕡𝕖𝕔𝕚𝕒𝕝 𝕆𝕗𝕗𝕖𝕣𝕤 𝕒𝕟𝕕 𝕌𝕡𝕕𝕒𝕥𝕖𝕤! 𝕔𝕠𝕞𝕖 𝕠𝕟 𝕔𝕠𝕞𝕖 𝕒𝕝𝕝 </marquee>
    </footer>
    
  );
};

export default Footer;