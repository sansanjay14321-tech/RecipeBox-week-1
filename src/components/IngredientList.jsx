function IngredientList({ ingredients }) {
  return (
    <div className="ingredients">
      <h4>Ingredients:</h4>

      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default IngredientList;