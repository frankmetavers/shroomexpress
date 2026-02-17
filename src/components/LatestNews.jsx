import { Link } from "react-router-dom";

const LatestNews = () => {
    return (
        <>
            <div className="latest-news-section py-5 my-4">
                <div className="container">
                    <h2 className="title-1">Latest <span className="text-red-1">News</span></h2>
                    <hr className="divider-1" />
                    <div className="row mt-4">
                        <div className="col-lg-6">
                            <Link to="/blogdetails" className="latest-news-section-card-2">
                                <div className="latest-news-section-card-2-cntnt-holder">
                                    <p className="latest-news-title-1">Cannabis Provincial News Roundup - July 2025</p>
                                    <p className="latest-news-cntnt-1 mt-2">Elementum vulputate platea pellentesque velit nisi id etiam donec felis viverra vel id sem netus pellentesque mattis tempus ante adipiscing pellentesque ut eu interdum sit</p>
                                </div>
                                <div className="latest-news-section-card-2-img-holder my-3 rounded-4 overflow-hidden">
                                    <img src="blog-1-hero.webp" alt="Cannabis Provincial News Roundup - July 2025" className="object-fit-cover w-100 h-100" />
                                </div>
                                <div className="latest-news-section-card-2-footer d-inline-flex align-items-center">
                                    <div className="latest-news-author-holder d-inline-flex align-items-center">
                                        <div className="latest-news-author-img-holder">
                                            <img src="dp-1.webp" alt="Sophia Martinez" className="object-fit-cover w-100 h-100" />
                                        </div>
                                        <div className="latest-news-author-cntnt-holder">
                                            <p>Sophia Martinez</p>
                                        </div>
                                    </div>
                                    <p className="latest-news-date-1 ms-auto me-0">July 4, 2025</p>
                                </div>
                            </Link>
                        </div>
                        <div className="col-lg-6">
                            <Link to="/blogdetails" className="latest-news-section-card">
                                <div className="latest-news-section-card-img-holder">
                                    <img src="blog-2-hero.webp" alt="Why Cannabis Delivery Is Canada's New Normal, Shroom Express Leads the Way" className="object-fit-cover w-100 h-100" />
                                </div>
                                <div className="latest-news-section-card-cntnt-holder">
                                    <p className="latest-news-title-1">Why Cannabis Delivery Is Canada's New Normal, Shroom Express Leads the Way</p>
                                    <p className="latest-news-date-1">July 4, 2025</p>
                                </div>
                            </Link>
                            <Link to="/blogdetails" className="latest-news-section-card">
                                <div className="latest-news-section-card-img-holder">
                                    <img src="blog-3-hero.webp" alt="Ontario's Green Shift: Cannabis Delivery Becomes the Province's Preferred Choice in 2025" className="object-fit-cover w-100 h-100" />
                                </div>
                                <div className="latest-news-section-card-cntnt-holder">
                                    <p className="latest-news-title-1">Ontario's Green Shift: Cannabis Delivery Becomes the Province's Preferred Choice in 2025</p>
                                    <p className="latest-news-date-1">July 4, 2025</p>
                                </div>
                            </Link>
                            <Link to="/blogdetails" className="latest-news-section-card flex-wrap">
                                <div className="latest-news-section-card-img-holder flex-fill mw-100" style={{ minHeight: "150px" }}>
                                    <img src="blog-1-hero.webp" alt="Ontario's Green Shift: Cannabis Delivery Becomes the Province's Preferred Choice in 2025" className="object-fit-cover w-100 h-100" />
                                </div>
                                <div className="latest-news-section-card-cntnt-holder flex-fill mw-100 flex-row align-items-end px-0 mt-3">
                                    <p className="latest-news-title-1">Ontario's Green Shift: Cannabis Delivery Becomes the Province's Preferred Choice in 2025</p>
                                    <p className="latest-news-date-1 ps-3 text-nowrap">July 4, 2025</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LatestNews;