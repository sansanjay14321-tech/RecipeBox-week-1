import IngredientList from "./IngredientList";

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">

      <img
        src={recipe.image}
        alt={recipe.name}
      />

      <div className="card-content">

        <h2>{recipe.name}</h2>

        <span className="category">
          {recipe.category}
        </span>

        <p>⏱️ Cooking Time: {recipe.time} minutes</p>

        <IngredientList ingredients={recipe.ingredients} />

      </div>

    </div>
  );
}

export default RecipeCard;