import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";

const Shop = () => {
  return (
    <>
      <PageLinks
        title="Shop - React Site"
        description="Browse our products"
        keywords="shop, products, react"
      />

      <Header />

      <main className="container mt-5">
        <h2>Shop Page</h2>
        <p>Coming Soon</p>
      </main>

      <Footer />
      <FooterLinks />
    </>
  );
};

export default Shop;