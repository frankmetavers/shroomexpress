import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import DeliveryPage from "./pages/DeliveryPage";
import Error from "./pages/Error";
import { HelmetProvider } from "react-helmet-async";

const App = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/:slug" element={<DeliveryPage />} />
          <Route path="/Error" element={<Error />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;