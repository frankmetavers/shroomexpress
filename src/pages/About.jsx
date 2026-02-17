import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";

const About = () => {
  return (
    <>
      <PageLinks
        title="About Us - React Site"
        description="Learn more about our company"
        keywords="about us, company, react"
      />

      <Header />

      <main className="container mt-5">
        <h2>About Page</h2>
        <p>This page has its own meta tags.</p>
      </main>

      <Footer />
      <FooterLinks />
    </>
  );
};

export default About;