import React from 'react';

export default function GetRecipeCard({loading , setLoading , getRecipe}) {
    return (
        <div className="recipe-cta py-10 px-8 rounded-md">
            <div className="recipe-cta__content flex flex-col gap-3">
                <h3 className="text-xl text-[#141413] font-semibold tracking-tight">Ready for a recipe?</h3>
                <p className="text-[#6B7280] text-lg">generate a recipe from your list of ingredients.</p>
            </div>
            <button
                onClick={() => {
                    getRecipe()
                    setLoading(prev => !prev)
            }}
                type="button" className="recipe-cta__button text-lg bg-[#D17557] text-[#FAFAF8] py-[.9rem] px-8   font-medium rounded-xl ">
                {loading ? "Generating..." : "Get Recipe"}
            </button>
        </div>
    )
}