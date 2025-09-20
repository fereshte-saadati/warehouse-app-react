import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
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
        </Routes>
        <Layout>
          <Routes>
            <Route path="/" element={<LoginPage />}></Route>
            <Route path="login" element={<LoginPage />}></Route>
            <Route path="register" element={<RegisterPage />}></Route>
          </Routes>
        </Layout>
      </ProductProvider>
    </>
  );
}

export default App;
