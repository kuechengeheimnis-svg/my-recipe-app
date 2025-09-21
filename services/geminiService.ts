import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The catchy title of the recipe." },
    description: { type: Type.STRING, description: "A brief, mouth-watering summary of the dish." },
    story: { type: Type.STRING, description: "A short, engaging story or introduction to the recipe, matching the persona." },
    ingredients: {
      type: Type.ARRAY,
      description: "A list of all ingredients with quantities and preparation notes (e.g., '1 cup flour, sifted').",
      items: { type: Type.STRING }
    },
    instructions: {
      type: Type.ARRAY,
      description: "Step-by-step cooking instructions. Each step should be a separate string in the array, without any numbering (e.g., 'Mix the flour and sugar.'). The frontend will handle numbering.",
      items: { type: Type.STRING }
    },
    prepTime: { type: Type.STRING, description: "Estimated preparation time (e.g., '15 minutes')." },
    cookTime: { type: Type.STRING, description: "Estimated cooking time (e.g., '30 minutes')." },
    servings: { type: Type.STRING, description: "The number of servings the recipe yields (e.g., '4 servings')." },
    expertTips: { type: Type.STRING, description: "Extra tips, tricks, or variations for the recipe, in line with the persona." },
    kitchenNotes: { type: Type.STRING, description: "General notes about the recipe. Do not tailor this to the user's specific kitchen." },
    visualDescription: { type: Type.STRING, description: "A detailed visual description of the final dish, as if for an image generation prompt. Describe the food, plating, garnishes, and style based on the source link or a classic representation of the dish." },
    recipeFAQ: {
      type: Type.ARRAY,
      description: "A list of 3-5 frequently asked questions and answers specifically about this recipe (e.g., substitution questions, storage tips, etc.).",
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING, description: "A potential question a user might have about the recipe." },
          answer: { type: Type.STRING, description: "A clear and helpful answer to the question." }
        },
        required: ["question", "answer"]
      }
    }
  },
  required: ["title", "description", "story", "ingredients", "instructions", "prepTime", "cookTime", "servings", "expertTips", "kitchenNotes", "visualDescription", "recipeFAQ"]
};

const isUrl = (input: string): boolean => {
  try {
    const url = new URL(input);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (_) {
    return false;
  }
};


export const generateRecipeText = async (
  recipeInput: string,
  kitchenDetails: string,
  personaDetails: string,
  articleStructure: string,
  language: string
): Promise<Recipe> => {
  let prompt: string;

  if (isUrl(recipeInput)) {
    try {
      // In a real-world app, this would require a server-side proxy to bypass CORS.
      const response = await fetch(recipeInput);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const htmlContent = await response.text();

      prompt = `
        You are a world-class recipe scraper and food blogger AI.

        1.  **Analyze the provided HTML content from the URL "${recipeInput}"**:
            *   From the following HTML, meticulously extract the core recipe (title, ingredients, instructions) and the main recipe image.
            *   Create a detailed visual description of the dish based on the image and text. This description should be objective and focus on the food's appearance, plating, and garnishes.
            HTML CONTENT (first 30kb):
            \`\`\`html
            ${htmlContent.substring(0, 30000)}
            \`\`\`

        2.  **Using the extracted data, enhance and rewrite the recipe** by creatively incorporating the following contexts:
            *   **Language:** The entire article must be written in **${language}**.
            *   **Persona:** Write the entire article in the specified tone: "${personaDetails}".
            *   **Article Structure:** Organize the content following this structure: "${articleStructure}".
            *   **IMPORTANT:** Do NOT use any kitchen-specific details when writing the recipe text. Kitchen details are for image generation later.
        
        3.  **Generate Recipe-Specific FAQs**: Create a list of 3-5 frequently asked questions that a cook might have about this specific recipe. Include questions about substitutions, storage, or technique.

        4.  **Format the output:** Your entire response must be a single, valid JSON object that strictly adheres to the provided schema, including the 'visualDescription' and 'recipeFAQ'. Do not include any text outside the JSON.
      `;
    } catch (error) {
      console.warn("Client-side fetch failed, likely due to CORS policy. Falling back to asking the model to access the URL directly.", error);
      // Fallback to the original prompt if fetch fails
      prompt = `
        You are a world-class recipe developer and food blogger AI. Your task is to generate a complete recipe article based on the user's request.

        1.  **Analyze the primary input URL:** "${recipeInput}".
            *   Access the content of this URL and meticulously extract the core recipe (title, ingredients, steps).
            *   **Crucially, find the main recipe image on that page and create a detailed visual description of the dish. This description should be objective and focus on the food's appearance, plating, and garnishes. This will be used to generate a new image later.**

        2.  **Enhance and rewrite the recipe** by creatively incorporating the following contexts:
            *   **Language:** The entire article must be written in **${language}**.
            *   **Persona:** Write the entire article in the specified tone: "${personaDetails}". This affects the voice, phrasing, and overall feel of the text.
            *   **Article Structure:** Organize the content following this structure: "${articleStructure}". This dictates the sections to include (e.g., story, instructions, tips) and their order.
            *   **IMPORTANT:** Do NOT use any kitchen-specific details when writing the recipe text. The recipe should be generic. Kitchen details will be used later for image generation only.

        3.  **Generate Recipe-Specific FAQs**: Create a list of 3-5 frequently asked questions that a cook might have about this specific recipe. Include questions about substitutions, storage, or technique.

        4.  **Format the output:** Your entire response must be a single, valid JSON object that strictly adheres to the provided schema, including the 'visualDescription' and 'recipeFAQ'. Do not include any text, notes, or markdown formatting outside of the JSON structure.
        `;
    }
  } else {
      // Prompt for when the input is a recipe name, not a URL
      prompt = `
      You are a world-class recipe developer and food blogger AI. Your task is to generate a complete recipe article based on the user's request.

      1.  **Analyze the recipe name:** "${recipeInput}".
          *   Find a popular and well-regarded version of that recipe.
          *   Create a classic visual description for the dish, as if for an image generation prompt.

      2.  **Enhance and rewrite the recipe** by creatively incorporating the following contexts:
          *   **Language:** The entire article must be written in **${language}**.
          *   **Persona:** Write the entire article in the specified tone: "${personaDetails}".
          *   **Article Structure:** Organize the content following this structure: "${articleStructure}".
          *   **IMPORTANT:** Do NOT use any kitchen-specific details when writing the recipe text. The recipe should be generic.

      3.  **Generate Recipe-Specific FAQs**: Create a list of 3-5 frequently asked questions that a cook might have about this specific recipe. Include questions about substitutions, storage, or technique.

      4.  **Format the output:** Your entire response must be a single, valid JSON object that strictly adheres to the provided schema, including the 'visualDescription' and 'recipeFAQ'. Do not include any text, notes, or markdown formatting outside of the JSON structure.
      `;
  }
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as Recipe;
  } catch (error) {
    console.error("Error generating recipe text:", error);
    throw new Error("Failed to generate recipe details. Please check your inputs and try again.");
  }
};

export const generateRecipeImage = async (visualDescription: string, kitchenDetails: string): Promise<string[]> => {
  const anglePrompts = [
    "shot from a 45-degree angle.",
    "shot from a 90-degree angle (top-down, flat-lay perspective).",
    "shot from a 45-degree angle, from the other side of the kitchen.",
    "shot from a 90-degree angle (top-down, flat-lay perspective), from the other side of the kitchen."
  ];

  const basePrompt = `Professional food photography of: ${visualDescription}. The photo is taken in a kitchen with these specific details: ${kitchenDetails}. The image must be appetizing, with high detail, vibrant colors, and professional lighting. The camera is `;

  const imagePromises = anglePrompts.map(angleModifier => {
    const fullPrompt = basePrompt + angleModifier;
    return ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: fullPrompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });
  });

  try {
    const responses = await Promise.all(imagePromises);
    
    const imageUrls = responses.map(response => {
      if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
      }
      throw new Error("An image in the set could not be generated.");
    });

    if (imageUrls.length !== 4) {
      throw new Error("Failed to generate all 4 images.");
    }
    
    return imageUrls;

  } catch (error) {
    console.error("Error generating recipe images:", error);
    throw new Error("Failed to generate recipe images.");
  }
};