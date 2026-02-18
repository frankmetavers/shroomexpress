import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";
import LatestNews from "../components/LatestNews";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

/* ✅ LOCAL PRODUCT CARD COMPONENT */
const ProductCard = ({ image, title, desc, price }) => {
    const [cartActive, setCartActive] = useState(false);
    const [favActive, setFavActive] = useState(false);
    const [compareActive, setCompareActive] = useState(false);

    const stopLinkClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    return (
        <Link to="/proddetails" className="prod-card-1 bg-white">
            <div className="prod-card-1-img-holder">
                <img src={image} alt={title} />
            </div>
            <div className="prod-card-1-cntnt-holder mt-2">
                <p className="prod-card-1-title-1">{title}</p>
                <p className="prod-card-1-cntnt-1 mb-3">{desc}</p>
                <p className="prod-card-1-rate-1 text-red-1 mt-auto">{price}</p>
                <div className="prod-card-1-cntnt-holder-footer mt-4">
                {/* ADD TO CART */}
                <button className={`add-to-cart-btn-1 ${cartActive ? "active" : ""}`} onClick={(e) => {stopLinkClick(e);setCartActive((prev) => !prev);}}><img src="proicons_cart.svg" width={22} height={22} alt="🛒" className="me-2"/>Add to Cart</button>

                {/* FAV */}                
                <button className={`add-to-fav-btn-1 ${favActive ? "active" : ""}`} onClick={(e) => {stopLinkClick(e);setFavActive((prev) => !prev);}}><img src="ion_heart-outline.svg" width={22} height={22} alt="💗" className="add-to-fav-icon-outlined" /><img src="ion_heart-filled.svg" width={22} height={22} alt="💗" className="add-to-fav-icon-filled" title="Favourite"/></button>

                {/* COMPARE */}
                <button className={`add-to-comp-btn-1 ${compareActive ? "active" : ""}`} onClick={(e) => {stopLinkClick(e);setCompareActive((prev) => !prev);}}><img src="hugeicons_git-compare.svg" width={22} height={22} alt="💗" title="Compare"/></button>
                </div>
            </div>
        </Link>
    );
};

const Home = () => {
    // testimonials card highlight effect
    const [activeIndex, setActiveIndex] = useState(0);

    const cardsCount = 3; // number of testimonials
    const delay = 2000;   // 3 seconds

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % cardsCount);
        }, delay);

        return () => clearInterval(interval);
    }, []);
    return (
    <>
        <PageLinks
            title="Shroom Express - Canada's Best-Selling Shroom Strains"
            description="Discover Canada's best-selling shroom strains, loved for their balanced effects and consistent quality. From uplifting and creative highs to deeply relaxing experiences, these top picks remain customer favorites nationwide."
            keywords="shroom strains, Shroom Express, Best-Selling Shroom Strains"
        />

        <Header />

        <main className="">
            <div className="home-hero">
                <div className="container">
                    <div className="row align-items-center flex-md-row flex-column-reverse">
                        <div className="col-md-6">
                            <h1 className="home-hero-title-1">Canada's Best-Selling <span className="text-red-1 d-table">Shroom Strains</span></h1>
                            <p className="home-hero-cntnt-1">Discover Canada's best-selling shroom strains, loved for their balanced effects and consistent quality. From uplifting and creative highs to deeply relaxing experiences, these top picks remain customer favorites nationwide.</p>
                            <div className="home-hero-order-options mt-3">
                                <div className="home-hero-order-option">
                                    <input type="radio" name="hhdo" value="delivery" className="home-hero-order-input" id="home-hero-order-checkbox" defaultChecked />
                                    <label htmlFor="home-hero-order-checkbox" className="home-hero-order-label">
                                        <img src="hugeicons_truck-delivery.svg" width={24} height={24} alt="" className="me-2" />
                                        Delivery
                                    </label>
                                </div>
                                <div className="home-hero-order-option">
                                    <input type="radio" name="hhdo" value="pickup" className="home-hero-order-input" id="home-hero-order-checkbox-2" />
                                    <label htmlFor="home-hero-order-checkbox-2" className="home-hero-order-label">
                                        <img src="stash_pin-place-duotone.svg" width={24} height={24} alt="" className="me-2" />
                                        Pickup
                                    </label>
                                </div>
                            </div>
                            <div className="home-hero-search-holder mt-3">
                                <form action="" className="d-flex align-items-center">
                                    <img src="/hugeicons_location-05.svg" width={24} height={24} alt="📌" />
                                    <input type="text" className="home-hero-search-input" placeholder="Enter delivery address" />
                                </form>
                            </div>
                        </div>
                        <div className="col-md-6 text-end">
                            <img src="home-hero.webp" width={578} height={407} alt="Canada's Best-Selling Shroom Strains" className="mw-100 h-auto d-table ms-auto me-0" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="home-prods-section-1">
                <div className="container">
                    <h2 className="title-1">Canada's Best-Selling <span className="text-red-1">Shroom Strains</span></h2>
                    <hr className="divider-1" />
                    <div className="row mt-4 listing-row-1">
                        <div className="col-md-3">
                            <ProductCard image="Melmac-final-1-1-920x920.png" title="Melmac (Dried)" desc="Melmac is a lab-bred variant of the famous Penis Envy mushroom." price="$35.00 - $170.00" />
                        </div>
                        <div className="col-md-3">
                            <ProductCard image="Axtecorum-2.png" title="Aztec God" desc="Unlock spiritual clarity with Aztec God magic mushrooms, revered for ancient..." price="$45.00 - $280.00" />
                        </div>
                        <div className="col-md-3">
                            <ProductCard image="Blue-Pulaski-final-1-1-920x920.png" title="Blue Pulaski (Dried)" desc="Blue Pulaski is a hybrid between two very popular strains, Melmac and Blue ..." price="$30.00 - $160.00" />
                        </div>
                        <div className="col-md-3">
                            <ProductCard image="B-final-1-1-920x920.png" title="B+ (Dried)" desc="B+ Magic Mushroom Strain: Ideal for beginners seeking a gentle introduction to psychedelics." price="$42.00 - $265.00" />
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 text-end">
                            <Link to="/shop" className="red-btn-1 text-center ms-auto me-0 px-4 d-inline-flex align-items-center">Shop Now <img src="streamline_next.svg" width={20} height={20} alt="" className="ms-2" /></Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="home-promo-section-1 mt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="home-promo-1-img-holder">
                                <img src="shroom-img-1.webp" width={565} className="mw-100 h-auto" alt="Shroom-Infused Chocolate Bars" />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <p className="site-label-1"><img src="material-symbols-light_workspace-premium-rounded.svg" alt="" className="me-2" />Premium Wellness Collection</p>
                            <p className="home-promo-title-1">Shroom-Infused <span className="font-holtwood">Chocolate</span> Bars</p>
                            <p className="home-promo-title-2 mt-3 mb-3">Tasty, Smooth, and Psychedelic</p>
                            <p className="cntnt-1 mb-3">Experience the perfect blend of gourmet chocolate and psilocybin. Our mushroom-infused chocolate bars are a delicious, discreet, and accurate way to dose for mindful micro dosing or full psychedelic adventures.</p>
                            <Link to="/shop" className="red-btn-1 text-center ms-auto me-0 px-4 d-inline-flex align-items-center">Shop Now <img src="streamline_next.svg" width={20} height={20} alt="" className="ms-2" /></Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="home-section-2">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3 text-center">
                            <img src="business_13636912 1.svg" width={75} height={75} alt="On Sale Now" className="mb-4" />
                            <p className="title-2 text-white mb-2">On Sale Now</p>
                            <p className="cntnt-2 text-light">We're offering discounts of up to 50% off on a wide variety of clothing and accessories.</p>
                        </div>
                        <div className="col-md-3 text-center">
                            <img src="money_4216762 2.svg" width={75} height={75} alt="Cash Program" className="mb-4" />
                            <p className="title-2 text-white mb-2">Cash Program</p>
                            <p className="cntnt-2 text-light">We offer a rewards program that allows you to earn points for every purchase you make.</p>
                        </div>
                        <div className="col-md-3 text-center">
                            <img src="exchange_9582920 1.svg" width={75} height={75} alt="Easy Returns" className="mb-4" />
                            <p className="title-2 text-white mb-2">Easy Returns</p>
                            <p className="cntnt-2 text-light">Our return process is easy and straightforward. We offer hassle-free returns on all our products.</p>
                        </div>
                        <div className="col-md-3 text-center">
                            <img src="exchange_9582920 2.svg" width={75} height={75} alt="Free Shipping" className="mb-4" />
                            <p className="title-2 text-white mb-2">Free Shipping</p>
                            <p className="cntnt-2 text-light">We're thrilled to offer all our customers free shipping on their orders!</p>
                        </div>
                    </div>
                </div>
            </div>

            <LatestNews />

            <div className="home-section-2 mt-0 py-5">
                <div className="container">
                    <p className="title-3 text-white text-center">Exclusive Offers for Your Wellness Journey</p>
                    <p className="cntnt-3 text-light text-center mt-2">Discover hand-picked deals on premium mushrooms and cannabis products across Canada.</p>
                    <div className="row mt-5">
                        <div className="col-md-3 text-center">
                            <img src="alarm_10212257 1.svg" width={60} height={60} alt="First-Time Customer?" className="mb-4" />
                            <p className="title-2 text-white mb-2">First-Time Customer?</p>
                            <p className="cntnt-2 text-light">Enjoy 20% off your first order, your wellness journey starts here.</p>
                        </div>
                        <div className="col-md-3 text-center">
                            <img src="open-box_5306982 1.svg" width={60} height={60} alt="Bundle & Save" className="mb-4" />
                            <p className="title-2 text-white mb-2">Bundle & Save</p>
                            <p className="cntnt-2 text-light">Curated mushroom & cannabis combos at up to 30% off.</p>
                        </div>
                        <div className="col-md-3 text-center">
                            <img src="truck_17951025 1.svg" width={60} height={60} alt="Free Shipping Canada-Wide" className="mb-4" />
                            <p className="title-2 text-white mb-2">Free Shipping Canada-Wide</p>
                            <p className="cntnt-2 text-light">On all orders over $150. Delivered discreetly to your door.</p>
                        </div>
                        <div className="col-md-3 text-center">
                            <img src="fire_9081147 1.svg" width={60} height={60} alt="Daily Dose Discount" className="mb-4" />
                            <p className="title-2 text-white mb-2">Daily Dose Discount</p>
                            <p className="cntnt-2 text-light">Subscribe & save 25% on your monthly microdosing essentials.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="testimonials-section py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-4">
                            <p className="home-hero-title-1">Canada's Voice of <span className="text-red-1">Natural</span> Wellness</p>
                            <p className="title-1 mt-3 mb-5 line-height-1-4">Real experiences from Canadians who found relief, clarity, and calm through our products.</p>
                            <Link className="red-btn-1 text-center px-4 d-inline-flex align-items-center">View More <img src="streamline_next.svg" width={20} height={20} alt="" className="ms-2" /></Link>
                        </div>
                        <div className="col-md-7 ms-auto me-0">
                            <div className={`testimonials-card-1 mb-3 ${activeIndex === 0 ? "highlight" : ""}`}>
                                <div className="testimonials-card-1-left">
                                    <img src="dp-2.webp" className="object-fit-cover w-100 h-100" alt="Mehwish" />
                                </div>
                                <div className="testimonials-card-1-middle">
                                    <p className="testi-card-title-1">Mehwish</p>
                                    <p className="testi-card-cntnt-1">“Super smooth experience! The quality is amazing and delivery was fast and discreet. Highly recommended.”</p>
                                </div>
                                <div className="testimonials-card-1-right">
                                    <svg width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M24.9688 23.5V13.2188C24.9688 10.789 26.9452 8.8125 29.375 8.8125H39.5831C40.0822 8.8125 40.5484 9.06645 40.818 9.48666C42.7773 12.5317 44.0625 14.8452 44.0625 19.0938C44.0625 21.8563 43.5289 24.5198 42.4776 27.0084C39.1843 34.9316 34.54 38.1731 26.4547 38.1875H26.4517C25.7517 38.1875 25.1494 37.6941 25.0116 37.0085C24.8739 36.3215 25.2397 35.633 25.8866 35.3634C29.7623 33.7482 30.9269 31.8565 32.2911 27.9062H29.375C26.9452 27.9062 24.9688 25.9298 24.9688 23.5ZM7.34375 27.9062H10.2598C8.89578 31.8565 7.73106 33.7482 3.85547 35.3632C3.20863 35.6329 2.84277 36.3213 2.98053 37.0084C3.11816 37.6941 3.72064 38.1875 4.42064 38.1875H4.42358C12.5089 38.1731 17.1532 34.9316 20.4465 27.0084C21.4977 24.5198 22.0312 21.8563 22.0312 19.0938C22.0312 14.8452 20.7461 12.5317 18.7868 9.48666C18.5171 9.06645 18.0509 8.8125 17.5519 8.8125H7.34375C4.914 8.8125 2.9375 10.789 2.9375 13.2188V23.5C2.9375 25.9298 4.914 27.9062 7.34375 27.9062Z" fill="#E8E8E8"/>
                                    </svg>
                                </div>
                            </div>
                            <div className={`testimonials-card-1 mb-3 ${activeIndex === 1 ? "highlight" : ""}`}>
                                <div className="testimonials-card-1-left">
                                    <img src="dp-4.webp" className="object-fit-cover w-100 h-100" alt="Jason M. - Vancouver" />
                                </div>
                                <div className="testimonials-card-1-middle">
                                    <p className="testi-card-title-1">Jason M. - Vancouver</p>
                                    <p className="testi-card-cntnt-1">“Great customer support and premium products. Effects were exactly as described. Will order again!”</p>
                                </div>
                                <div className="testimonials-card-1-right">
                                    <svg width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M24.9688 23.5V13.2188C24.9688 10.789 26.9452 8.8125 29.375 8.8125H39.5831C40.0822 8.8125 40.5484 9.06645 40.818 9.48666C42.7773 12.5317 44.0625 14.8452 44.0625 19.0938C44.0625 21.8563 43.5289 24.5198 42.4776 27.0084C39.1843 34.9316 34.54 38.1731 26.4547 38.1875H26.4517C25.7517 38.1875 25.1494 37.6941 25.0116 37.0085C24.8739 36.3215 25.2397 35.633 25.8866 35.3634C29.7623 33.7482 30.9269 31.8565 32.2911 27.9062H29.375C26.9452 27.9062 24.9688 25.9298 24.9688 23.5ZM7.34375 27.9062H10.2598C8.89578 31.8565 7.73106 33.7482 3.85547 35.3632C3.20863 35.6329 2.84277 36.3213 2.98053 37.0084C3.11816 37.6941 3.72064 38.1875 4.42064 38.1875H4.42358C12.5089 38.1731 17.1532 34.9316 20.4465 27.0084C21.4977 24.5198 22.0312 21.8563 22.0312 19.0938C22.0312 14.8452 20.7461 12.5317 18.7868 9.48666C18.5171 9.06645 18.0509 8.8125 17.5519 8.8125H7.34375C4.914 8.8125 2.9375 10.789 2.9375 13.2188V23.5C2.9375 25.9298 4.914 27.9062 7.34375 27.9062Z" fill="#E8E8E8"/>
                                    </svg>
                                </div>
                            </div>
                            <div className={`testimonials-card-1 ${activeIndex === 2 ? "highlight" : ""}`}>
                                <div className="testimonials-card-1-left">
                                    <img src="dp-3.webp" className="object-fit-cover w-100 h-100" alt="Sophia L. - Montreal" />
                                </div>
                                <div className="testimonials-card-1-middle">
                                    <p className="testi-card-title-1">Sophia L. - Montreal</p>
                                    <p className="testi-card-cntnt-1">“Loved the packaging and product freshness. Very professional service and easy checkout process.”</p>
                                </div>
                                <div className="testimonials-card-1-right">
                                    <svg width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M24.9688 23.5V13.2188C24.9688 10.789 26.9452 8.8125 29.375 8.8125H39.5831C40.0822 8.8125 40.5484 9.06645 40.818 9.48666C42.7773 12.5317 44.0625 14.8452 44.0625 19.0938C44.0625 21.8563 43.5289 24.5198 42.4776 27.0084C39.1843 34.9316 34.54 38.1731 26.4547 38.1875H26.4517C25.7517 38.1875 25.1494 37.6941 25.0116 37.0085C24.8739 36.3215 25.2397 35.633 25.8866 35.3634C29.7623 33.7482 30.9269 31.8565 32.2911 27.9062H29.375C26.9452 27.9062 24.9688 25.9298 24.9688 23.5ZM7.34375 27.9062H10.2598C8.89578 31.8565 7.73106 33.7482 3.85547 35.3632C3.20863 35.6329 2.84277 36.3213 2.98053 37.0084C3.11816 37.6941 3.72064 38.1875 4.42064 38.1875H4.42358C12.5089 38.1731 17.1532 34.9316 20.4465 27.0084C21.4977 24.5198 22.0312 21.8563 22.0312 19.0938C22.0312 14.8452 20.7461 12.5317 18.7868 9.48666C18.5171 9.06645 18.0509 8.8125 17.5519 8.8125H7.34375C4.914 8.8125 2.9375 10.789 2.9375 13.2188V23.5C2.9375 25.9298 4.914 27.9062 7.34375 27.9062Z" fill="#E8E8E8"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <Footer />
        <FooterLinks />
    </>
    );
};

export default Home;