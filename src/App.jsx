import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProductsPage from "./pages/ProductsPage";
import ProductProvider from "./context/productProvider";
function App() {
  return (
    <>
      <ProductProvider>
        <Routes>
          <Route path="products" element={<ProductsPage />}></Route>
          <Route path="/" element={<LoginPage />}></Route>
          <Route path="login" element={<LoginPage />}></Route>
          <Route path="register" element={<RegisterPage />}></Route>
        </Routes>
      </ProductProvider>
    </>
  );
}

export default App;
