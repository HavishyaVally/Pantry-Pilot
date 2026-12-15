import React from 'react';

export default function FormEl({ingredients, handleSubmit}) {
    return (
        <form action={handleSubmit} id="form" className={` ${ingredients.length > 0 ? "" : "flex-1"} ingredient-form w-full flex gap-4 md:flex-row flex-col justify-center`}>
            <label htmlFor="ingredient-input" className="sr-only ">Add Ingredient</label>
            <input id="ingredient-input"
                   className="w-full md:w-[399px] p-4 border border-[#D1D5DB] shadow-sm"
                   type="text"
                   name="ingredient"
                   required
                   placeholder="e.g. oregano" />
            <button type="submit" className="p-4 shadow-sm border-0 rounded-md">
                + Add ingredient
            </button>
        </form>
    )
}