import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import DeliveryPage from "./pages/DeliveryPage";
import Error from "./pages/Error";
import Shop from "./pages/Shop";
import Blogdetails from "./pages/Blogdetails";
import ProdDetails from "./pages/ProdDetails";
import { HelmetProvider } from "react-helmet-async";

const App = () => {
    return (
        <HelmetProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/:slug" element={<DeliveryPage />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/Error" element={<Error />} />
                    <Route path="/blogdetails" element={<Blogdetails />} />
                    <Route path="/proddetails" element={<ProdDetails />} />
                </Routes>
            </BrowserRouter>
        </HelmetProvider>
    );
};

export default App;