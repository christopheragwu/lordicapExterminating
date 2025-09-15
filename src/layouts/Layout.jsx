import NavBar from "./NavBar";
import Footer from "./Footer";
import AppRoutes from "./AppRoutes";

const Layout = () => {
  return (
    <>
      <header>
        <NavBar />
      </header>
      <mian>
        <AppRoutes />
      </mian>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default Layout;
