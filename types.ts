export interface Recipe {
  title: string;
  description: string;
  story: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: string;
  expertTips: string;
  kitchenNotes: string;
  visualDescription: string;
  recipeFAQ: { question: string; answer: string; }[];
}

export interface Profile {
  name: string;
  kitchenDetails: string;
  personaDetails: string;
  articleStructure: string;
}