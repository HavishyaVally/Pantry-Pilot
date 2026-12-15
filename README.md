<div align="center">

<img src="src/assets/logo.png" alt="Pantry Pilot Logo" width="110" />

# Pantry Pilot

**Turn whatever's in your kitchen into a delicious recipe — instantly, with AI.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![OpenRouter](https://img.shields.io/badge/Powered_by-OpenRouter-FF6B6B?style=for-the-badge)](https://openrouter.ai/)

</div>

---

<div align="center">

### 🍳 What is Pantry Pilot?

A minimal, AI-powered cooking assistant that takes the ingredients you already have on hand and returns **one practical, delicious recipe** — complete with quantities, step-by-step instructions, and a chef's tip.

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🧺 Ingredient Tracking
Add ingredients one at a time via a clean, focused form. Each ingredient appears instantly in your kitchen list with a subtle slide-down animation.

</td>
<td width="50%" valign="top">

### 🤖 AI Recipe Generation
One click sends your ingredient list to OpenRouter's `nvidia/nemotron-3.5-super-vl` model, which returns a fully formatted recipe in Markdown.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📖 Beautiful Markdown Rendering
Recipes are rendered via `react-markdown` with styled headings, lists, and blockquotes — including a highlighted **Chef's Tip** callout.

</td>
<td width="50%" valign="top">

### ⚡ Real-Time Loading States
The **Get Recipe** button toggles to *"Generating..."* while the request is in flight, giving clear feedback without blocking the UI.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🎨 Tailwind + Motion Polish
Built with Tailwind CSS v4 and `tailwindcss-motion` for smooth, tasteful micro-animations (fade-ups, slide-downs).

</td>
<td width="50%" valign="top">

### 🔄 Instant Reset
Click the **Pantry Pilot** logo in the header to reload the app and start over with a fresh ingredient list.

</td>
</tr>
</table>

---

## 🖼️ How It Works

```text
┌────────────────────┐     ┌─────────────────────┐     ┌────────────────────┐
│  Add ingredients   │ ──▶ │   Get Recipe click  │ ──▶ │  Recipe rendered   │
│  (FormEl.jsx)      │     │   (api/ai.js)       │     │  (RecipeSection)   │
└────────────────────┘     └─────────────────────┘     └────────────────────┘
```

<details>
<summary><b>📂 Click to view the full request flow</b></summary>

<br/>

1. **`FormEl`** captures an ingredient from the `<form>` and passes a `FormData` object up to `MainBody.handleSubmit`.
2. **`MainBody`** appends it to the `ingredients` state array and renders `IngredientList` + `GetRecipeCard`.
3. Clicking **Get Recipe** calls `MainBody.getRecipe`, which invokes `getRecipeFromGemma(ingredients)` from `api/ai.js`.
4. **`getRecipeFromGemma`** sends a `POST` to `https://openrouter.ai/api/v1/chat/completions` with:
    - A strict **system prompt** enforcing clean Markdown output
    - A **user message** like: *"I have oregano, garlic, tomato. Please give me a recipe you'd recommend I make!"*
    - `model: "nvidia/nemotron-3.5-super-vl"`, `max_tokens: 10245`
5. The response's `choices[0].message.content` is returned and stored in `recipe` state.
6. **`RecipeSection`** renders the Markdown via `react-markdown` with Tailwind typography overrides.

</details>

---

## 🚀 Getting Started

### Prerequisites

<table>
<tr><td><b>Node.js</b></td><td>v18 or newer (recommended: v20+)</td></tr>
<tr><td><b>npm</b></td><td>v9 or newer</td></tr>
<tr><td><b>OpenRouter API Key</b></td><td>Get one free at <a href="https://openrouter.ai/keys">openrouter.ai/keys</a></td></tr>
</table>

### 1. Clone & Install

```bash
git clone https://github.com/your-username/pantry-pilot.git
cd pantry-pilot
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_RECIPE_API_KEY=sk-or-v1-your-openrouter-key-here
```

> ⚠️ **Important:** The app throws `Missing VITE_RECIPE_API_KEY in .env` if this variable is absent. Vite exposes only variables prefixed with `VITE_` to client code.

### 3. Run the Dev Server

```bash
npm run dev
```

Then open the URL Vite prints (usually <http://localhost:5173>).

### 4. Build for Production

```bash
npm run build
npm run preview
```

---

## 🗂️ Project Structure

```text
pantry-pilot/
├── src/
│   ├── api/
│   │   └── ai.js                  # OpenRouter call + SYSTEM_PROMPT
│   ├── assets/
│   │   └── logo.png               # Header logo
│   ├── components/
│   │   ├── Header.jsx             # Fixed header with logo + title
│   │   ├── MainBody.jsx           # State hub: ingredients, recipe, loading
│   │   ├── FormEl.jsx             # Ingredient input form
│   │   ├── IngredientList.jsx     # Displays added ingredients
│   │   ├── GetRecipeCard.jsx      # CTA card with loading button
│   │   └── RecipeSection.jsx      # Markdown recipe renderer
│   ├── App.jsx                    # Root component
│   ├── App.css                    # Component-level styles
│   ├── index.css                  # Tailwind import + base resets
│   └── main.jsx                   # Vite entry point
├── .env                           # 🔐 Not committed — add your key here
├── index.html
├── package.json
└── vite.config.js
```

---

## 🧩 Component Reference

<details>
<summary><b>📌 App.jsx</b></summary>

Root component. Renders `<Header />` and `<MainBody />` inside a React fragment.

</details>

<details>
<summary><b>📌 MainBody.jsx</b></summary>

Owns the three pieces of application state:

| State | Type | Purpose |
|---|---|---|
| `ingredients` | `string[]` | User's on-hand ingredients |
| `recipe` | `string` | Markdown returned by the AI |
| `loading` | `boolean` | Whether a request is in flight |

**Handlers:**
- `handleSubmit(formData)` — reads `formData.get('ingredient')` and appends to `ingredients`.
- `getRecipe()` — awaits `getRecipeFromGemma(ingredients)` and sets `recipe` if non-empty.

</details>

<details>
<summary><b>📌 FormEl.jsx</b></summary>

Controlled-by-native-form input. Uses React 19's `action={handleSubmit}` prop for progressive enhancement. The input is `required` and `name="ingredient"`.

</details>

<details>
<summary><b>📌 IngredientList.jsx</b></summary>

Renders each ingredient as a `<li>` with a `motion-preset-slide-down` entrance animation.

</details>

<details>
<summary><b>📌 GetRecipeCard.jsx</b></summary>

CTA card shown **only** when ingredients exist and no recipe has been generated yet. Button label flips between `"Get Recipe"` and `"Generating..."`.

</details>

<details>
<summary><b>📌 RecipeSection.jsx</b></summary>

Wraps `<ReactMarkdown>` with Tailwind arbitrary variants to style:

- `h1`, `h2`, `h3` → headings
- `ul`, `ol` → disc/decimal lists with left padding
- `blockquote` → 4px left border, italic

</details>

<details>
<summary><b>📌 api/ai.js</b></summary>

Exports `getRecipeFromGemma(ingredientsArr)`.

**Request shape:**

```json
{
  "model": "nvidia/nemotron-3.5-super-vl",
  "messages": [
    { "role": "system", "content": "<SYSTEM_PROMPT>" },
    { "role": "user", "content": "I have <ingredients>. Please give me a recipe you'd recommend I make!" }
  ],
  "max_tokens": 10245
}
```

**Error handling:**
- Throws `Missing VITE_RECIPE_API_KEY in .env` if the key is absent.
- Throws the OpenRouter error message if `!response.ok || data.error`.
- Catches all failures, logs to console, and returns `""` so the UI fails gracefully.

</details>

---

## 🧠 The System Prompt

The AI is instructed to behave as a **creative home-cook assistant** with strict output rules:

<table>
<tr><th>Rule</th><th>Behavior</th></tr>
<tr><td><b>Use everything</b></td><td>Every ingredient the user listed must appear in the recipe.</td></tr>
<tr><td><b>Minimal additions</b></td><td>Only common pantry staples (oil, salt, pepper, garlic, water) may be added.</td></tr>
<tr><td><b>No filler</b></td><td>Output <i>only</i> the recipe — no "Sure!" or "Here's what you can make!"</td></tr>
<tr><td><b>Strict Markdown shape</b></td><td>Title → description → times → Ingredients → Instructions → Chef's Tip</td></tr>
</table>

<details>
<summary><b>📜 Click to view the exact Markdown template the model must follow</b></summary>

```markdown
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

1. **Step Title:** Clear, concise action with visual cues and timing.
2. **Step Title:** Next step...

---

> **Chef's Tip:** One practical tip for better flavor, texture, or an easy substitution.
```

</details>

---

## 🛠️ Tech Stack

| Layer | Technology | Why it's here |
|---|---|---|
| **Framework** | React 19 | State + component model; `action` prop on forms |
| **Build Tool** | Vite | Fast HMR, native `import.meta.env` support |
| **Styling** | Tailwind CSS v4 | Utility-first, arbitrary variants for Markdown |
| **Animation** | tailwindcss-motion | Preset entrance animations with zero config |
| **Markdown** | react-markdown | Safe, component-driven Markdown rendering |
| **AI Provider** | OpenRouter | Unified API across models; easy model swapping |

---

## 🔐 Environment Variables

<table>
<tr><th>Variable</th><th>Required</th><th>Description</th></tr>
<tr>
<td><code>VITE_RECIPE_API_KEY</code></td>
<td>✅ Yes</td>
<td>OpenRouter API key. Must be prefixed with <code>VITE_</code> to be exposed to the client.</td>
</tr>
</table>

---

## 🎨 Design Tokens

| Token | Value | Used for |
|---|---|---|
| `#FAFAF8` | Off-white | Page background, button text on dark |
| `#141413` | Charcoal | Add-ingredient button, primary text |
| `#D17557` | Terracotta | Get Recipe CTA button |
| `#F0EFEB` | Warm gray | CTA card background |
| `#6B7280` | Gray | Secondary text |
| `#D1D5DB` | Light gray | Input border |
| `#475467` | Slate | Recipe body text |

Font: **Inter** (`font-family` set in `index.css`).

---

## 🧪 Available Scripts

<table>
<tr><th>Command</th><th>Description</th></tr>
<tr><td><code>npm run dev</code></td><td>Start Vite dev server with HMR</td></tr>
<tr><td><code>npm run build</code></td><td>Build production bundle to <code>dist/</code></td></tr>
<tr><td><code>npm run preview</code></td><td>Preview the production build locally</td></tr>
<tr><td><code>npm run lint</code></td><td>Run ESLint (if configured)</td></tr>
</table>

---
## 🤝 Contributing

```bash
# 1. Fork the repo
# 2. Create a feature branch
git checkout -b feat/my-feature

# 3. Commit with conventional messages
git commit -m "feat: add ingredient removal"

# 4. Push and open a PR
git push origin feat/my-feature
```

---

