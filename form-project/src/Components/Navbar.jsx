import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/product">Product</Link> | 
      <Link to="/service">Service</Link> | 
      <Link to="/contact">Contact</Link>
    </nav>
  );
};

export default Navbar;