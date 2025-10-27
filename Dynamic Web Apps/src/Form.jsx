import React from "react";

export default function Form() {
    const [ingredients, setIngredients] = React.useState([]);

    function handleSubmit(event) {
        event.preventDefault();
        const newIngredient = event.target.ingredient.value.trim();

        if (!ingredients.includes(newIngredient)) {
            setIngredients(prevIngredients => {
                const updatedIngredients = [...prevIngredients, newIngredient];
                return updatedIngredients;
            });
            event.target.ingredient.value = "";
        }
    }

    return (
        <main>
            <form className="add-ingredient-form" onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="e.g Oregano" 
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button type="submit">Add ingredient</button>
            </form>
            
            <section className="ingredients-list">
                <h3>Ingredients:</h3>
                <ul>
                    {ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                    ))}
                </ul>
            </section>
         </main>
    )
}