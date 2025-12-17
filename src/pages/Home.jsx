import CategoryCard from '../components/CategoryCard.jsx';
import potzImage from '../assets/Potz/PotzHome.jpeg'; // your image

function Home() {
  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Liyamart.lk</h2>
      <p className="text-lg text-gray-600 mb-6">
        Your one-stop shop for Potz, PrintGo, and Stationery!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CategoryCard
          name="Potz"
          desc="Beautiful indoor plant pots."
          link="/potz"
          image={potzImage} // add image
        />
        <CategoryCard
          name="PrintGo"
          desc="Print & deliver online effortlessly."
          disabled={true} // disable this card
        />
        <CategoryCard
          name="Stationery"
          desc="Shop school & office items."
          disabled={true} // disable this card
        />
      </div>
    </div>
  );
}

export default Home;
