import { Plus } from 'lucide-react';
import { Recipe } from '../data/recipes';
import { useCart } from '../context/CartContext';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const { addItem } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <span className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700">
          {recipe.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{recipe.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">₹{recipe.price}</span>
          <button
            onClick={() => addItem(recipe)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
