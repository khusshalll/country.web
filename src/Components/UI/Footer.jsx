import { Footer, FooterCopyright, FooterLink, FooterLinkGroup } from "flowbite-react";
// Ensure your CSS file with those classes is imported here
import "./Footer.css"; 

export function MyFooter() {
  return (
    // .footer-section handles the background and relative positioning
    <Footer container className="footer-section">
      <div className="w-full">
        {/* .footer-contact provides the flex layout and icon styling */}
        <div className="footer-contact">
          <div className="icon">
            {/* Example: Add your icons here to see the .icon nth-child(2) rotation */}
            <span className="icon"></span>
            <span className="icon"></span> 
          </div>
          
          {/* .footer-contact-text manages the column layout and text colors */}
          <div className="footer-contact-text">
            <p>Contact Us</p>
            <p>Reach out for support anytime.</p>
          </div>
        </div>

        {/* .footer-menu handles the alignment of the link group */}
        <div className="footer-menu">
          <FooterLinkGroup>
            <FooterLink href="#">About</FooterLink>
            <FooterLink href="#">Privacy Policy</FooterLink>
            <FooterLink href="#">Licensing</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
          </FooterLinkGroup>
        </div>
    
       
       
        <div className="flex">
            <FooterCopyright className="text-white"
          href="#" 
          
           
          year={new Date().getFullYear()} 
          
        /> 
         <p>World-Atlas™  </p>
        </div>
      </div>
    </Footer>
  );
}

export default MyFooter;
