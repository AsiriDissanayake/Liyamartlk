import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Potz from './pages/Potz.jsx';
import PrintGo from './pages/PrintGo.jsx';
import Stationery from './pages/Stationery.jsx';
import Cart from './pages/Cart.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/potz" element={<Potz />} />
          <Route path="/printgo" element={<PrintGo />} />
          <Route path="/stationery" element={<Stationery />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
