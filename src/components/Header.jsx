import { Link, NavLink, useMatch, useLocation } from "react-router-dom";

const Header = () => {
    // Match any child route under /about (city pages)
    // const deliveryActive = useMatch("/about");
    const { pathname } = useLocation();
    const deliveryActive = pathname.startsWith("/delivery-");
    const aboutMatch = useMatch("/about");
    const contactMatch = useMatch("/contact");
    const faqMatch = useMatch("/faq");

    const aboutActive = aboutMatch || contactMatch || faqMatch;
    return (
        <>
        <div className="top-header py-3">
            <div className="container text-center">
                <p className="top-header-text d-inline-flex align-items-center me-3 mb-0">
                    <img src="/hugeicons_truck-delivery.svg" width={16} height={16} alt="truck" className="me-2" />
                    Free delivery on orders $100+
                </p>
                <p className="top-header-text d-inline-flex align-items-center me-3 mb-0">
                    <img src="/hugeicons_coupon-percent.svg" width={16} height={16} alt="ticket" className="me-2" />
                    Unveil your coupon code
                </p>
                <p className="top-header-text d-inline-flex align-items-center me-3 mb-0">
                    <img src="/hugeicons_message-02.svg" width={16} height={16} alt="sms" className="me-2" />
                    SMS to place an order: (647) 991-6104
                </p>
                <p className="top-header-text d-inline-flex align-items-center me-3 mb-0">
                    <img src="/hugeicons_time-02.svg" width={16} height={16} alt="clock" className="me-2" />
                    Delivery hours: 10AM - 10PM
                </p>
            </div>
        </div>

        <div className="header">
            <div className="container">
                <div className="d-flex align-items-center">
                    <div className="header-left col-md-9 d-inline-flex align-items-center">
                        <Link to="/" className="me-3">
                            <img src="/shroom-express-logo.webp" alt="Shroom Express Logo" width={70} />
                        </Link>
                        <div className="header-nav">
                            <ul className="header-nav-ul d-flex align-items-center mb-0 list-unstyled">
                                {/* DELIVERY MENU */}
                                <li className={`header-nav-li header-nav-li-has-submenu ${ deliveryActive ? "active" : "" }`}>
                                    <span className="header-nav-link">Delivery</span>
                                    <div className="header-nav-submenu">
                                        <ul className="header-nav-submenu-ul list-unstyled mb-0">
                                        {[
                                            "mississauga",
                                            "oakville",
                                            "milton",
                                            "etobicoke",
                                            "toronto",
                                            "burlington",
                                            "brampton",
                                            "acton",
                                            "georgetown",
                                        ].map((city) => (
                                            <li key={city} className="header-nav-li header-nav-submenu-li">
                                                <NavLink to={`/delivery-${city}`} className={({ isActive }) => `header-nav-link header-nav-submenu-link ${ isActive ? "active" : "" }` } >{city.charAt(0).toUpperCase() + city.slice(1)}</NavLink>
                                            </li>
                                        ))}
                                        </ul>
                                    </div>
                                </li>
                                
                                {/* ABOUT US */}
                                <li className={`header-nav-li header-nav-li-has-submenu ${ aboutActive ? "active" : "" }`}>
                                    <span className="header-nav-link">About Us</span>
                                    <div className="header-nav-submenu">
                                        <ul className="header-nav-submenu-ul list-unstyled mb-0">
                                            <li className="header-nav-li header-nav-submenu-li">
                                                <NavLink to="/about" className={({ isActive }) => `header-nav-link header-nav-submenu-link ${ isActive ? "active" : "" }` } >About Us</NavLink>
                                            </li>
                                            <li className="header-nav-li header-nav-submenu-li">
                                                <NavLink to="/contact" className={({ isActive }) => `header-nav-link header-nav-submenu-link ${ isActive ? "active" : "" }` } >Contact Us</NavLink>
                                            </li>
                                            <li className="header-nav-li header-nav-submenu-li">
                                                <NavLink to="/faq" className={({ isActive }) => `header-nav-link header-nav-submenu-link ${ isActive ? "active" : "" }` } >FAQ</NavLink>
                                            </li>
                                        </ul>
                                    </div>
                                </li>

                                {/* LATEST OFFERS */}
                                <li className="header-nav-li">
                                    <NavLink to="/offers" className={({ isActive }) => `header-nav-link ${isActive ? "active" : ""}`}>Latest offers</NavLink>
                                </li>
                            </ul>
                        </div>
                        <div className="header-search-holder ms-3">
                            <form action="" className="d-flex align-items-center">
                                <img src="/si_search-line.svg" width={18} height={18} alt="🔍" />
                                <input type="text" className="header-search-input" placeholder="Search for products..." />
                            </form>
                        </div>
                    </div>
                    <div className="header-right col-md-3 text-end">
                        <Link className="red-btn-1 w-100 text-center d-table ms-auto me-0 px-5 w-auto">Log In</Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Header;