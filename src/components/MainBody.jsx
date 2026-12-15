import react from 'react';
import FormEl from "./FormEl.jsx"
import IngredientList from "./IngredientList.jsx"
import GetRecipeCard from "./GetRecipeCard.jsx";
import RecipeSection from "./RecipeSection.jsx";
import {getRecipeFromGemma} from "../api/ai.js"
import React from "react";

export default function MainBody() {
    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState("")
    const [loading, setLoading] = React.useState(false)

    async function getRecipe() {
        const recipeMarkdown = await getRecipeFromGemma(ingredients)
        if (recipeMarkdown) {
            setRecipe(recipeMarkdown)
        }
    }
    function handleSubmit(formData) {
        const ingredient = formData.get('ingredient')
        setIngredients(prevValue => [...prevValue, ingredient])

    }
    return (
        <main className="flex flex-col shadow-sm pt-36 px-[2.15rem] pb-16 ">
            <FormEl ingredients={ingredients} handleSubmit={handleSubmit}/>
            {ingredients.length>0 &&
                <>
                <IngredientList ingredients={ingredients}/>
                    {recipe ? null : <GetRecipeCard loading={loading} setLoading={setLoading} getRecipe={getRecipe}/>}
                </>
            }
            {recipe && <RecipeSection recipe={recipe}/> }
        </main>
    )
}