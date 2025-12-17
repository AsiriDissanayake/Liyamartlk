import { Link } from 'react-router-dom';
import logo from "../assets/Logo/Liyamart.png"; // import logo

function Navbar() {
  return (
    <nav className="bg-green-700 text-white px-3 py-1 flex justify-between items-center">
      <Link to="/" className="flex items-center space-x-3">
        <div className="bg-white p-1 rounded">
          <img src={logo} alt="Liyamart Logo" className="h-14 w-14 object-contain" />
        </div>
        <h1 className="text-2xl font-bold">Liyamart.lk</h1>
      </Link>
      <div className="space-x-6">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/potz" className="hover:underline">Potz</Link>
        <Link to="/printgo" className="hover:underline">PrintGo</Link>
        <Link to="/stationery" className="hover:underline">Stationery</Link>
        <Link to="/cart" className="hover:underline">Cart</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;
