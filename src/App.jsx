import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="recipe-container">
        <h2>Explore Our Recipes</h2>

        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;