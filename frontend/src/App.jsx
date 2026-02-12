import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";

import ProductList from "./pages/ProductList.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Navbar from "./components/Navbar.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from './pages/CheckoutPage';
import PrivateRouter from "./components/PrivateRouter.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";


function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/PrivateRouter"element={<PrivateRouter/>}/>
             <Route path="/checkout" element={<CheckoutPage/>}/>
                <Route path="/Login"element={<Login/>}/>
          <Route path="/Signup"element={<Signup/>}/>
      
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;