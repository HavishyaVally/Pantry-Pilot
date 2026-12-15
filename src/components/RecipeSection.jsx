import React from 'react';
import ReactMarkdown from "react-markdown"


export default function RecipeSection(props) {
    return (
        <section className="suggested-recipe-container motion-preset-fade-up-small">
            <h2 className="text-3xl font-bold mb-7">Pantry Pilot Recommends :</h2>
            <div className="recipe-container space-y-4 leading-relaxed [&_h1]:text-xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-6 [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic">
                <ReactMarkdown>
                    {props.recipe}
                </ReactMarkdown>
            </div>
        </section>
    )
}