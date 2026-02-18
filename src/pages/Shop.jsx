import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

/* ✅ MUST BE OUTSIDE Shop large-collapsible-cntnt */
const ReadMoreContent = ({ children, collapsedHeight = 60 }) => {
    const [expanded, setExpanded] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const contentRef = useRef(null);

    useEffect(() => {
        if (contentRef.current) {
            setShowButton(
                contentRef.current.scrollHeight > collapsedHeight
            );
        }
    }, [collapsedHeight]);
    const handleToggle = () => {
        setExpanded(prev => !prev);

        // ✅ Scroll page to top smoothly
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    return (
        <div className="readmore-wrapper">
            <div
                ref={contentRef}
                className="large-collapsible-cntnt"
                style={{
                maxHeight: expanded ? "none" : `${collapsedHeight}px`,
                overflow: "hidden",
                transition: "max-height 0.35s ease"
                }}
            >
                {children}
            </div>

            {showButton && (
                <button
                type="button"
                className="read-more-btn"
                onClick={handleToggle}
                >
                    {expanded ? "Read Less" : "Read More"}
                </button>
            )}
        </div>
    );
};

// price range slider
const PriceRangeSlider = () => {
    const MIN = 20;
    const MAX = 300;

    const [minPrice, setMinPrice] = useState(MIN);
    const [maxPrice, setMaxPrice] = useState(MAX);

    const handleMinChange = (e) => {
        const value = Math.min(Number(e.target.value), maxPrice - 1);
        setMinPrice(value);
    };

    const handleMaxChange = (e) => {
        const value = Math.max(Number(e.target.value), minPrice + 1);
        setMaxPrice(value);
    };

    const leftPercent = ((minPrice - MIN) / (MAX - MIN)) * 100;
    const rightPercent = ((maxPrice - MIN) / (MAX - MIN)) * 100;

    return (
        <div className="price-range-wrapper px-2">
            <div className="range-slider">
                <div className="slider-track"></div>

                <div
                className="slider-range"
                style={{
                    left: `${leftPercent}%`,
                    width: `${rightPercent - leftPercent}%`
                }}
                ></div>

                <input
                type="range"
                min={MIN}
                max={MAX}
                value={minPrice}
                onChange={handleMinChange}
                />

                <input
                type="range"
                min={MIN}
                max={MAX}
                value={maxPrice}
                onChange={handleMaxChange}
                />
            </div>

            <p className="price-label mt-1 fw-bold">
                Price: ${minPrice} — ${maxPrice}
            </p>
        </div>
    );
};

const Shop = () => {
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

    // filter btn and sidebar
    const [showFilterBtn, setShowFilterBtn] = useState(false);
    const [hideOnClick, setHideOnClick] = useState(false);

    /* ---------------- SCROLL HANDLER ---------------- */
    useEffect(() => {
        const handleScroll = () => {
            setShowFilterBtn(window.scrollY > 200);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    /* ------------- OFFCANVAS EVENTS ---------------- */
    useEffect(() => {
        const offcanvasEl = document.getElementById("filterOffcanvas");

        if (!offcanvasEl) return;

        offcanvasEl.addEventListener("hidden.bs.offcanvas", () => {
            setHideOnClick(false); // show button again
        });
    }, []);
    return (
        <>
        <PageLinks
            title="Shop - Shroom Express"
            description="Browse our products"
            keywords="cannabis products, psilocybin products, mushroom products, microdosing products, shroom express shop"
        />

        <Header />

        <main className="shop-listing-page">
            <div className="inner-top-section-1 pt-4">
                <div className="container">
                    <h1 className="title-3 mb-4">Cannabis & Mushroom Products for Sale</h1>
                    <ReadMoreContent collapsedHeight={60}>
                        <p className="cntnt-1 mb-3">Your trusted destination for <strong>fast cannabis and mushroom delivery</strong>. We provide rapid, reliable service, bringing <strong>premium cannabis and curated mushroom products</strong> straight to your door. Enjoy <strong>1-hour delivery</strong> or receive a <strong>free pre-roll*</strong> with your order.</p>
                        <p className="cntnt-1 mb-3">Explore a carefully selected range of <strong>high-quality marijuana and mushroom offerings</strong>, chosen for freshness, potency, and consistency. Whether you're looking for an <strong>energizing Sativa</strong>, a <strong>balanced Hybrid</strong>, a <strong>deeply relaxing Indica</strong>, or <strong>premium mushroom products</strong>, Shroom Express has you covered.</p>
                        <p className="cntnt-1 mb-3">Earn <strong>3% SHROOM CA$H</strong> on every order. Shop with confidence—if you're not satisfied with the quality, we guarantee* a replacement.</p>

                        <p className="cntnt-1 mb-2 fw-bold">Select Products</p>
                        <ul>
                            <li>Cannabis Flower</li>
                            <li>Edibles (Cannabis & Mushroom)</li>
                            <li>Vape Pens</li>
                            <li>Concentrates</li>
                            <li>Mushroom Products</li>
                            <li>CBD</li>
                            <li>Accessories</li>
                            <li>Topicals</li>
                        </ul>

                        <p className="cntnt-1 mb-2 fw-bold">Select Genetics</p>
                        <ul>
                            <li>Hybrid Dominant</li>
                            <li>Sativa Dominant</li>
                            <li>Indica Dominant</li>
                        </ul>
                        <p className="cntnt-1 mb-2 fw-bold">Service Areas Covered</p>
                        <ul>
                            <li><strong>Oakville</strong> - Fast delivery in a vibrant lakeside community.</li>
                            <li><strong>Mississauga</strong> - Quick, dependable service across diverse neighborhoods.</li>
                            <li><strong>Etobicoke</strong> - Convenient delivery in a scenic, park-filled area.</li>
                            <li><strong>Brampton</strong> - Efficient service in a rapidly growing city.</li>
                            <li><strong>Burlington</strong> - Reliable doorstep delivery in a family-friendly waterfront city.</li>
                            <li><strong>Acton</strong> - Prompt delivery in a charming small-town setting.</li>
                            <li><strong>Georgetown</strong> - Rapid service in a historic and picturesque community.</li>
                            <li><strong>Milton</strong> - Fast delivery in a scenic and expanding town.</li>
                            <li><strong>Toronto</strong> - Speedy delivery across Canada's largest city.</li>
                        </ul>
                        <p className="cntnt-1 mb-2 fw-bold">How It Works</p>
                        <ol>
                            <li><strong>Browse</strong> - Explore our full range of cannabis and mushroom products online.</li>
                            <li><strong>Apply Coupons</strong> - Use available promo codes at checkout.</li>
                            <li><strong>Place Your Order</strong> - Add products to your cart and complete checkout.</li>
                            <li><strong>Fast Delivery</strong> - Sit back and relax. We aim to deliver within <strong>1 hour</strong>. If we're late, you'll receive a <strong>free pre-roll*</strong>.</li>
                        </ol>
                    </ReadMoreContent>
                </div>
            </div>

            <div className="shop-page-listing pt-4 pb-5">
                <div className="container">
                    <div className="row listing-row-1">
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
                </div>
            </div>

            {/* ================= FILTER TAB ================= */}
            <button
                type="button"
                className={`filter-tab 
                ${showFilterBtn ? "show" : ""} 
                ${hideOnClick ? "hide" : ""}
                `}
                data-bs-toggle="offcanvas"
                data-bs-target="#filterOffcanvas"
                onClick={() => setHideOnClick(true)}
            >
                <span>FILTER</span>
            </button>

            {/* ================= OFFCANVAS ================= */}
            <div
                className="offcanvas offcanvas-end"
                tabIndex="-1"
                id="filterOffcanvas"
            >
                <div className="offcanvas-header border-bottom">
                    <h5 className="offcanvas-title fw-bold">Filters</h5>
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="offcanvas"
                    ></button>
                </div>

                <div className="offcanvas-body">
                    <div className="shop-page-filter-1-body">
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">Weed</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Flowers" value="43" />
                                            <label htmlFor="subcategory_Flowers" className="form-check-label">Flowers</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Pre-rolls" value="44" />
                                            <label htmlFor="subcategory_Pre-rolls" className="form-check-label">Pre-rolls</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Infused Pre-rolls" value="46" />
                                            <label htmlFor="subcategory_Infused Pre-rolls" className="form-check-label">Infused Pre-rolls</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-3 border">Filter by Price</p>
                            <PriceRangeSlider />
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">Edible</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Gummies" value="13" />
                                            <label htmlFor="subcategory_Gummies" className="form-check-label">Gummies</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Chocolates" value="14" />
                                            <label htmlFor="subcategory_Chocolates" className="form-check-label">Chocolates</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Drinks" value="47" />
                                            <label htmlFor="subcategory_Drinks" className="form-check-label">Drinks</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_CBD" value="45" />
                                            <label htmlFor="subcategory_CBD" className="form-check-label">CBD</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">Vape pen</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Cartridges" value="9" />
                                            <label htmlFor="subcategory_Cartridges" className="form-check-label">Cartridges</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Kits" value="10" />
                                            <label htmlFor="subcategory_Kits" className="form-check-label">Kits</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Disposables" value="11" />
                                            <label htmlFor="subcategory_Disposables" className="form-check-label">Disposables</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Batteries" value="12" />
                                            <label htmlFor="subcategory_Batteries" className="form-check-label">Batteries</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">Concentrate</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Hash" value="17" />
                                            <label htmlFor="subcategory_Hash" className="form-check-label">Hash</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Shatter" value="18" />
                                            <label htmlFor="subcategory_Shatter" className="form-check-label">Shatter</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Distillate" value="19" />
                                            <label htmlFor="subcategory_Distillate" className="form-check-label">Distillate</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">Accessory</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Rolling Paper" value="23" />
                                            <label htmlFor="subcategory_Rolling Paper" className="form-check-label">Rolling Paper</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="subcategories[]" id="subcategory_Blunt Wrap" value="24" />
                                            <label htmlFor="subcategory_Blunt Wrap" className="form-check-label">Blunt Wrap</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">Genetics</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="genetics[]" id="genetic_1" value="1" />
                                            <label htmlFor="genetic_1" className="form-check-label">Hybrid</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="genetics[]" id="genetic_2" value="2" />
                                            <label htmlFor="genetic_2" className="form-check-label">Sativa</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="genetics[]" id="genetic_3" value="3" />
                                            <label htmlFor="genetic_3" className="form-check-label">Indica</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">CBD</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_5" value="5.00" />
                                            <label htmlFor="cbd_mg_5" className="form-check-label">5 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_10" value="10.00" />
                                            <label htmlFor="cbd_mg_10" className="form-check-label">10 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_15" value="15.00" />
                                            <label htmlFor="cbd_mg_15" className="form-check-label">15 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_20" value="20.00" />
                                            <label htmlFor="cbd_mg_20" className="form-check-label">20 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_40" value="40.00" />
                                            <label htmlFor="cbd_mg_40" className="form-check-label">40 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_100" value="100.00" />
                                            <label htmlFor="cbd_mg_100" className="form-check-label">100 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_1000" value="1000.00" />
                                            <label htmlFor="cbd_mg_1000" className="form-check-label">1000 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_1200" value="1200.00" />
                                            <label htmlFor="cbd_mg_1200" className="form-check-label">1200 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbd_mg[]" id="cbd_mg_1500" value="1500.00" />
                                            <label htmlFor="cbd_mg_1500" className="form-check-label">1500 mg</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">CBN</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbn_mg[]" id="cbn_mg_2" value="2.00" />
                                            <label htmlFor="cbn_mg_2" className="form-check-label">2 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbn_mg[]" id="cbn_mg_5" value="5.00" />
                                            <label htmlFor="cbn_mg_5" className="form-check-label">5 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbn_mg[]" id="cbn_mg_8" value="8.00" />
                                            <label htmlFor="cbn_mg_8" className="form-check-label">8 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbn_mg[]" id="cbn_mg_10" value="10.00" />
                                            <label htmlFor="cbn_mg_10" className="form-check-label">10 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbn_mg[]" id="cbn_mg_20" value="20.00" />
                                            <label htmlFor="cbn_mg_20" className="form-check-label">20 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="cbn_mg[]" id="cbn_mg_50" value="50.00" />
                                            <label htmlFor="cbn_mg_50" className="form-check-label">50 mg</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sp-filter-cat-box mb-3">
                            <p className="sp-filter-cat-box-title-1 p-2 mb-2 border">THC</p>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc[]" id="flolow" value="20" />
                                            <label htmlFor="flolow" className="form-check-label">Low (0-20%)</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc[]" id="flomedium" value="30" />
                                            <label htmlFor="flomedium" className="form-check-label">Medium (21-30%)</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc[]" id="flohigh" value="31" />
                                            <label htmlFor="flohigh" className="form-check-label">High (31%+)</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="sp-filter-main-group px-2">
                                <div className="sp-filter-main-items">
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc_mg[]" id="thc_mg_200" value="200.00" />
                                            <label htmlFor="thc_mg_200" className="form-check-label">200 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc_mg[]" id="thc_mg_250" value="250.00" />
                                            <label htmlFor="thc_mg_250" className="form-check-label">250 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc_mg[]" id="thc_mg_500" value="500.00" />
                                            <label htmlFor="thc_mg_500" className="form-check-label">500 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc_mg[]" id="thc_mg_600" value="600.00" />
                                            <label htmlFor="thc_mg_600" className="form-check-label">600 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc_mg[]" id="thc_mg_1000" value="1000.00" />
                                            <label htmlFor="thc_mg_1000" className="form-check-label">1000 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc_mg[]" id="thc_mg_1500" value="1500.00" />
                                            <label htmlFor="thc_mg_1500" className="form-check-label">1500 mg</label>
                                        </div>
                                    </div>
                                    <div className="sp-filter-main-item mb-2">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input shadow-none" name="thc_mg[]" id="thc_mg_3000" value="3000.00" />
                                            <label htmlFor="thc_mg_3000" className="form-check-label">3000 mg</label>
                                        </div>
                                    </div>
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

export default Shop;