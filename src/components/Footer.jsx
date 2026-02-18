import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
/* ✅ LOCAL COMPONENTS */
const quickLinks = () => {
    return (
        <>
            <Link to="/about" className="footer-link-1">About Us</Link>
            <Link to="/contact" className="footer-link-1">Contact Us</Link>
            <Link to="/faq" className="footer-link-1">FAQ</Link>
        </>
    );
};
const knowledgecentre = () => {
    return (
        <>
            <Link to="/about" className="footer-link-1">Mushroom Guide</Link>
            <Link to="/contact" className="footer-link-1">Strain Info</Link>
            <Link to="/faq" className="footer-link-1">Microdosing Guide</Link>
        </>
    );
};
const support = () => {
    return (
        <>
            <Link to="/about" className="footer-link-1">Help Center</Link>
            <Link to="/contact" className="footer-link-1">Track Order</Link>
            <Link to="/faq" className="footer-link-1">Shipping Info</Link>
        </>
    );
};
const Footer = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
    return (
        <>
        <div className="footer bg-white pt-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-5">
                        <Link className="footer-logo"><img src="shroom-express-logo.webp" width={99} height={78} alt="Shroom Express" /></Link>
                        <h2 className="title-1 mt-4 mb-2">Join Our <span className="text-red-1">Community</span></h2>
                        <p className="footer-text-1">Our newsletter is your shortcut to staying informed and inspired. Whether it's fresh articles, expert tips, product updates, or special offers, we send only what matters.</p>
                        <form action="" className="footer-subscribe-form mt-4 mb-0">
                            <div className="input-group">
                                <input type="text" className="form-control" placeholder="Enter your mail" aria-label="Enter your mail" aria-describedby="button-addon2"/>
                                <button className="red-btn-1 border-0" type="button" id="button-addon2">Subscribe</button>
                            </div>
                        </form>
                    </div>
                    <div className="col-md-6 ms-auto me-0">
                        <div className="row">
                            <div className="col-md-4">
                                <p className="footer-title-1"><img src="link-icon.svg" width={20} height={24} alt="" className="me-2" />QUICK LINKS</p>
                                {quickLinks()}
                            </div>
                            <div className="col-md-5">
                                <p className="footer-title-1"><img src="book-icon.svg" width={20} height={24} alt="" className="me-2" />KNOWLEDGE CENTRE</p>
                                {knowledgecentre()}
                            </div>
                            <div className="col-md-3">
                                <p className="footer-title-1"><img src="support-icon.svg" width={20} height={24} alt="" className="me-2" />SUPPORT</p>
                                {support()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container border-top mt-3 py-3 bottom-footer-container">
                <div className="row align-items-center">
                    <div className="col-md-7">
                        <p className="footer-text-2">© {new Date().getFullYear()} Shroom Express. All Rights Reserved. | Powered and Enhanced by <Link to="https://www.metaversedevelopment.world" target="_blank" className="fw-bold">Metaverse Development</Link></p>
                    </div>
                    <div className="col-md-3 justify-content-center d-inline-flex align-items-center">
                        <Link to="/faq" className="footer-link-1 mb-0 me-3">Privacy Policy</Link>
                        <Link to="/faq" className="footer-link-1 mb-0">Terms & Conditions</Link>
                    </div>
                    <div className="col-md-2 text-end">
                        <div className="socials-holder-1">
                            <Link className="socials-link-1" title="X">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 21L10.548 13.452M10.548 13.452L3 3H8L13.452 10.548M10.548 13.452L16 21H21L13.452 10.548M21 3L13.452 10.548" stroke="#636363" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </Link>
                            <Link className="socials-link-1" title="Pinterest">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7.99995 14.5C4.99995 10 9.46195 6.5 12.5 6.5C15.538 6.5 18 8.154 18 12C18 15.038 16 17 14 17C12 17 11 15 11.5 12M12 10L8.99995 21.5" stroke="#636363" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22Z" stroke="#636363" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </Link>
                            <Link className="socials-link-1" title="Reddit">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 22C16.9706 22 21 19.0899 21 15.5C21 11.9101 16.9706 9 12 9C7.02944 9 3 11.9101 3 15.5C3 19.0899 7.02944 22 12 22Z" stroke="#636363" strokeWidth="1.5"/>
                                    <path d="M15.5 16.7798C14.503 17.5671 13.2704 17.9967 12 17.9998C10.7296 17.9967 9.49705 17.5671 8.5 16.7798" stroke="#636363" strokeWidth="1.5" strokeLinecap="round"/>
                                    <path d="M19 6C20.1046 6 21 5.10457 21 4C21 2.89543 20.1046 2 19 2C17.8954 2 17 2.89543 17 4C17 5.10457 17.8954 6 19 6Z" stroke="#636363" strokeWidth="1.5"/>
                                    <path d="M18 10.07C18.1884 9.74372 18.4596 9.47293 18.7862 9.28505C19.1128 9.09717 19.4832 8.99884 19.86 9.00002C21.042 9.00002 22 9.95002 22 11.12C22 11.937 21.534 12.646 20.85 13M6 10.07C5.81161 9.74372 5.5404 9.47293 5.2138 9.28505C4.8872 9.09717 4.51678 8.99884 4.14 9.00002C3.86028 8.99871 3.58305 9.0525 3.32412 9.15833C3.06519 9.26416 2.82964 9.41995 2.63093 9.61681C2.43221 9.81367 2.27421 10.0477 2.16596 10.3057C2.0577 10.5636 2.00131 10.8403 2 11.12C2 11.937 2.466 12.646 3.15 13" stroke="#636363" strokeWidth="1.5" strokeLinecap="round"/>
                                    <path d="M17 4C14.643 4 13.464 4 12.732 4.732C12 5.464 12 6.643 12 9" stroke="#636363" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M9.00802 13H8.99902M15.008 13H14.999" stroke="#636363" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <button className={`back-to-top ${visible ? "show" : ""}`} onClick={scrollToTop} aria-label="Back to top" >↑</button>
        </>
    );
};

export default Footer;