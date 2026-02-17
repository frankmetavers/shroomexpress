import { useParams, Navigate } from "react-router-dom";
import PageLinks from "../components/PageLinks";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLinks from "../components/FooterLinks";

const allowedCities = [
  "mississauga",
  "oakville",
  "milton",
  "etobicoke",
  "toronto",
  "burlington",
  "brampton",
  "acton",
  "georgetown",
];

const DeliveryPage = () => {
  const { slug } = useParams();

  // slug = "delivery-milton"
  if (!slug || !slug.startsWith("delivery-")) {
    return <Navigate to="/" replace />;
  }

  const city = slug.replace("delivery-", "");

  // Validate city
  if (!allowedCities.includes(city)) {
    return <Navigate to="/Error" replace />;
  }

  const cityName = city.replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      <PageLinks
        title={`Delivery in ${cityName} | ShroomExpress`}
        description={`Fast delivery service in ${cityName}`}
        keywords={`delivery ${cityName}, shroomexpress`}
      />

      <Header />

      <main className="container mt-5">
        <h1>Delivery in {cityName}</h1>
        <p>
          This is a dummy delivery page for <strong>{cityName}</strong>.
          One React page, multiple URLs like <code>delivery-milton</code>.
        </p>
      </main>

      <Footer />
      <FooterLinks />
    </>
  );
};

export default DeliveryPage;