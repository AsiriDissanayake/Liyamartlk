import ProductCard from "../components/ProductCard.jsx";
import potzFullSet1 from '../assets/Potz/PotzHome.jpeg';
import pot1 from "../assets/Potz/Pot1.jpeg";
import pot2 from "../assets/Potz/Pot2.jpeg";
import pot3 from "../assets/Potz/Pot3.jpeg";

function Potz() {
  const products = [
    { name: "Full set 1", price: "Rs 3,750", image: potzFullSet1, description : "3 Pots with wood shelf \n 2 pots : 10cm * 10cm \n 1 pot : 10cm * 8cm"},
    { name: "Neon Pothos", price: "Rs 750", image: pot1 , description : "Pot : Cement (Design 1) \n Size : 20cm * 10cm"},
    { name: "Monstera (Swiss cheese)", price: "Rs 650", image: pot2 , description : "Pot : Cement (Design 1) \n Size : 20cm * 10cm"},
    { name: "Manjula Pothos", price: "Rs 750", image: pot3 , description : "Pot : Cement (Design 1) \n Size : 20cm * 10cm"},
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-green-700 text-center">
        Potz Collection
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            image={product.image}
            description = {product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Potz;
