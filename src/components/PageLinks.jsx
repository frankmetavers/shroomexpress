import { Helmet } from "react-helmet-async";

const PageLinks = ({ title, description, keywords }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap" rel="stylesheet"/>

      {/* Custom CSS */}
      <link rel="stylesheet" href="/src/assets/css/style.css" />
      <link rel="stylesheet" href="/src/assets/css/responsive.css" />
    </Helmet>
  );
};

export default PageLinks;