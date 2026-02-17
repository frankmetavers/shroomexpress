import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";

const Error = () => {
  return (
    <>
      <PageLinks
        title="Page Not Found - Shroom Express"
        description="The page you are looking for does not exist."
        keywords="404, not found, shroomexpress"
      />

      <Header />

      <main className="container mt-5">
        <h2>404 - Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>
      </main>

      <Footer />
      <FooterLinks />
    </>
  );
};

export default Error;