import { useEffect } from "react";

const FooterLinks = () => {
  useEffect(() => {
    // load custom.js AFTER jQuery is ready
    import("../assets/js/custom.js");
  }, []);

  return null;
};

export default FooterLinks;