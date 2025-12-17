import { Link } from 'react-router-dom';

function CategoryCard({ name, desc, link, image, disabled }) {
  const content = (
    <div
      className={`border rounded-2xl shadow p-6 transition bg-white ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg'
      }`}
    >
      {image && <img src={image} alt={name} className="w-full h-64 object-cover mb-4 rounded-2xl" />}
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-gray-600 mb-3">{desc}</p>
      {!disabled && (
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          Shop Now
        </button>
      )}
      {disabled && <span className="text-gray-500 italic">Coming Soon</span>}
    </div>
  );

  // If disabled, render as div; else render as Link
  return disabled ? content : <Link to={link}>{content}</Link>;
}

export default CategoryCard;
