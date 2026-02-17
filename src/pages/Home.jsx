import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";

const Home = () => {
  return (
    <>
      <PageLinks
        title="Shroom Express - Canada's Best-Selling Shroom Strains"
        description="Discover Canada's best-selling shroom strains, loved for their balanced effects and consistent quality. From uplifting and creative highs to deeply relaxing experiences, these top picks remain customer favorites nationwide."
        keywords="shroom strains, Shroom Express, Best-Selling Shroom Strains"
      />

      <Header />

      <main className="container mt-5">
        <h2>Home Page</h2>
        <p>This is a demo home page using reusable components.</p>
        <button className="btn btn-primary">Bootstrap Button</button>
      </main>

      <Footer />
      <FooterLinks />
    </>
  );
};

export default Home;