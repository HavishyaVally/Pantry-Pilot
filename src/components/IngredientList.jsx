import React from 'react';

export default function IngredientList({ingredients}) {

    return (
        <section className="ingredient-list-section">
            <h2 className="text-3xl font-semibold">Ingredients on hand:</h2>
            <ul className="ingredient-list flex flex-col gap-4 text-gray-600 ">
                {ingredients.map((item , index) => {
                    return (
                        <li className="font-medium text-lg motion-preset-slide-down " key={index}>{item}</li>
                    )
                })}
            </ul>

        </section>
    )
}