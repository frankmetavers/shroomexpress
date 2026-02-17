import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";

const Blogdetails = () => {
  return (
    <>
      <PageLinks
        title="Blog Details - React Site"
        description="Read detailed blog posts"
        keywords="about us, company, react"
      />

      <Header />

      <main className="container mt-5">
        <h2>Blog Details Page</h2>
        <p>Coming soon...</p>
      </main>

      <Footer />
      <FooterLinks />
    </>
  );
};

export default Blogdetails;