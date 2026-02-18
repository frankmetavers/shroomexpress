import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
/* Swiper */
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

/*font awesome icons*/
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as faStarSolid } from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";

/* Fancybox */
import { Fancybox as NativeFancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
const ProdDetails = () => {
    const [favActive, setFavActive] = useState(false);
    const [compareActive, setCompareActive] = useState(false);

    const stopLinkClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };
    const images = [
        "Melmac-final-1-1-920x920.png",
        "Axtecorum-2.png",
        "Blue-Pulaski-final-1-1-920x920.png",
        "B-final-1-1-920x920.png"
    ];

    const [qty, setQty] = useState(4);
    /* Initialize Fancybox*/
    useEffect(() => {
        NativeFancybox.bind("[data-fancybox='product-gallery']", {
            zoomEffect: false,
            Thumbs: false,
            Toolbar: {
                display: ["close"]
            }
        });

        return () => {
            NativeFancybox.destroy();
        };
    }, []); 
//     const openFancybox = (startIndex) => {
//   NativeFancybox.show(
//     images.map((img) => ({
//       src: img,
//       type: "image"
//     })),
//     {
//       startIndex,
//       animated: false,
//       dragToClose: false,
//       placeFocusBack: false,
//       Thumbs: false,
//       Toolbar: {
//         display: ["close"]
//       }
//     }
//   );
// };
    return (
        <>
        <PageLinks
            title="Shop - Shroom Express"
            description="Browse our products"
            keywords="cannabis products, psilocybin products, mushroom products, microdosing products, shroom express shop"
        />

        <Header />

        <main className="product-details-page">
            <div className="container py-4">
                <div className="row g-4">
                    {/* ================= LEFT IMAGE SLIDER ================= */}
                    <div className="col-md-6">
                        <div className="prod-slider-wrapper">
                            <Swiper
                                modules={[Navigation]}
                                navigation
                                loop
                                slidesPerView={1}
                                className="prod-swiper"
                                >
                                {images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        {/* <div
                                            className="prod-slider-img"
                                            onClick={() => openFancybox(index)}
                                        >
                                            <img src={img} alt="Product" />
                                        </div> */}
                                        <a
                                            href={img}
                                            data-fancybox="product-gallery"
                                            className="prod-slider-img"
                                        >
                                            <img src={img} alt="Product" />
                                        </a>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>

                    {/* ================= RIGHT CONTENT ================= */}
                    <div className="col-md-6">
                        <h1 className="prod-title">Blue Pulaski (Dried)</h1>

                        {/* Rating */}
                        <div className="prod-rating my-2">
                            <FontAwesomeIcon icon={faStarSolid} />
                            <FontAwesomeIcon icon={faStarSolid} />
                            <FontAwesomeIcon icon={faStarSolid} />
                            <FontAwesomeIcon icon={faStarSolid} />
                            <FontAwesomeIcon icon={faStarRegular} />
                            <span className="rating-text">4.0 (120 Review)</span>
                        </div>

                        {/* Price */}
                        <div className="prod-price">$30.00 - $160.00</div>

                        {/* Description bullets */}
                        <ul className="prod-points">
                            <li>
                            <strong>Blue Meanies Magic Mushrooms:</strong> Known for their distinctive deep blue “stain” upon handling.
                            </li>
                            <li>
                            <strong>Easily Bruised:</strong> High concentrations of psilocybin cause rapid bruising.
                            </li>
                            <li>
                            <strong>Potency:</strong> Average 🍄
                            </li>
                        </ul>

                        {/* Quantity Pills */}
                        <div className="prod-qty-section">
                            <p className="qty-title">Quantity</p>

                            <div className="qty-pills">
                                <label className="qty-pill">
                                    <input
                                        type="radio"
                                        name="product_qty"
                                        value="3.5"
                                        defaultChecked
                                    />
                                    <span>3.5g</span>
                                </label>

                                <label className="qty-pill">
                                    <input
                                        type="radio"
                                        name="product_qty"
                                        value="7"
                                    />
                                    <span>7g</span>
                                </label>

                                <label className="qty-pill">
                                    <input
                                        type="radio"
                                        name="product_qty"
                                        value="14"
                                    />
                                    <span>14g</span>
                                </label>

                                <label className="qty-pill">
                                    <input
                                        type="radio"
                                        name="product_qty"
                                        value="28"
                                    />
                                    <span>28g</span>
                                </label>
                            </div>
                        </div>

                        {/* Quantity + CTA */}
                        <div className="prod-cart-row">
                            <div className="qty-box">
                                <button className="qty-box-btn-minus" onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
                                <span>{qty}</span>
                                <button className="qty-box-btn-plus" onClick={() => setQty(q => q + 1)}>+</button>
                            </div>

                            <button className="btn-add-cart red-btn-1">
                                <img src="proicons_cart.svg" width={22} height={22} alt="" />
                                Add to cart
                            </button>

                            <button className="btn-buy-now">
                                <img src="iconamoon_shopping-bag-light.svg" width={22} height={22} alt="" />
                                Buy Now
                            </button>

                            {/* FAV */}                
                            <button title="Favourite" className={`add-to-fav-btn-1 ${favActive ? "active" : ""}`} onClick={(e) => {stopLinkClick(e);setFavActive((prev) => !prev);}}><img src="ion_heart-outline.svg" width={22} height={22} alt="💗" className="add-to-fav-icon-outlined" /><img src="ion_heart-filled.svg" width={22} height={22} alt="💗" className="add-to-fav-icon-filled"/></button>

                            {/* COMPARE */}
                            <button title="Compare" className={`add-to-comp-btn-1 ${compareActive ? "active" : ""}`} onClick={(e) => {stopLinkClick(e);setCompareActive((prev) => !prev);}}><img src="hugeicons_git-compare.svg" width={22} height={22} alt="💗"/></button>
                        </div>

                        {/* Offer */}
                        <p className="prod-offer">Add $100.00 to cart and get free same day delivery, free shipping or Express Delivery for just $5!</p>

                        {/* Meta */}
                        <p className="prod-meta">
                            <strong>SKU:</strong> N/A &nbsp; | &nbsp;
                            <strong>Categories:</strong> Shop Mushroom, Shroom Strains
                        </p>
                    </div>
                </div>
            </div>
        </main>

        <Footer />
        <FooterLinks />
        </>
    );
};

export default ProdDetails;