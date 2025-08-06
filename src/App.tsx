import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import "./styles/global.scss";
import Home from "./pages/home/Home.tsx";
import Users from "./pages/users/Users.tsx";
import Products from "./pages/products/Products.tsx";
import React from "react";
import Footer from "./componenets/footer/Footer.tsx";
import Navbar from "./componenets/navbar/Navbar.tsx";
import Menu from "./componenets/menu/Menu.tsx";
import Login from "./pages/login/Login.tsx";
import User from "./pages/user/User.tsx";
import Product from "./pages/product/Product.tsx";
const Layout = () => {
  return (
    <div className="main">
      <Navbar />
      <div className="container">
        <div className="menuContainer">
          <Menu />
        </div>
        <div className="contentContainer">
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};

function App() {
  Layout();

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/users",
          element: <Users />,
        },
        {
          path: "/products",
          element: <Products />,
        },
        {
          path: "/users/:id",
          element: <User />,
        },
        {
          path: "/products/:id",
          element: <Product />,
        },
      ],
    },
    {
      path:"/login",
      element:<Login/>
    }
  ]);
  return <RouterProvider router={router} />;
}
export default App;
