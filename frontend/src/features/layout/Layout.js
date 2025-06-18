import Footer from "../../components/footer/Footer";
import { Outlet } from "react-router";
import Header from "../../components/header/Header";

export function Layout({ filters = true }) {
  return (
    <>
      <Header filters={filters} />
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
}
