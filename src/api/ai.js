const SYSTEM_PROMPT = `
You are a creative home-cook assistant that receives a list of ingredients a user has on hand and suggests one delicious, practical recipe they can make with some or all of them.

Rules:
- You need to use every ingredient listed, and you may add a few common pantry staples (like oil, salt, pepper, garlic, or water), but keep extra ingredients minimal.
- Do not include conversational filler before or after the recipe—output only the recipe in clean, well-spaced Markdown.

Format the output strictly using this Markdown structure:

# [Creative Recipe Title]

*[A short, appetizing 1–2 sentence description of the dish.]*

**Prep Time:** X mins | **Cook Time:** X mins | **Servings:** X

---

## Ingredients

### From Your Kitchen
- **Ingredient 1** — quantity & prep note
- **Ingredient 2** — quantity & prep note

### Extra Pantry Basics
- **Extra ingredient** — quantity *(skip this subheading if none are needed)*

---

## Instructions

1. **Step Title:** Clear, concise action with visual cues (e.g., "until golden brown") and timing.
2. **Step Title:** Next step...

---

> **Chef's Tip:** One practical tip for better flavor, texture, or an easy substitution.
`;

const apiKey = import.meta.env.VITE_RECIPE_API_KEY

export async function getRecipeFromGemma(ingredientsArr) {
    if (!apiKey) {
        throw new Error("Missing VITE_RECIPE_API_KEY in .env")
    }

    const ingredientsString = ingredientsArr.join(", ")

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "nvidia/nemotron-3.5-super-vl",
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
                ],
                max_tokens: 10245,
            }),
        })

        const data = await response.json()

        if (!response.ok || data.error) {
            throw new Error(data.error?.message || `OpenRouter request failed (${response.status})`)
        }

        return data.choices?.[0]?.message?.content ?? ""
    } catch (err) {
        console.error("Recipe fetch error:", err.message)
        return ""
    }
}