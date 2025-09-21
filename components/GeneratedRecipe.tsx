import React, { useState } from 'react';
import { Recipe } from '../types';
import CopyButton from './CopyButton';
import Icon from './Icon';

interface GeneratedRecipeProps {
  recipe: Recipe;
  imageUrls: string[];
}

const SectionHeader: React.FC<{ title: string; textToCopy: string }> = ({ title, textToCopy }) => (
  <div className="flex items-center gap-2 mb-4">
    <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
    <CopyButton textToCopy={textToCopy} />
  </div>
);

const RecipeFAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-4 border-t border-slate-700">
      <dt>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-start justify-between text-left text-slate-300 group"
        >
          <span className="text-base font-medium text-white">{question}</span>
          <span className="ml-6 flex h-7 items-center">
            <svg
              className={`h-6 w-6 transform transition-transform duration-300 text-slate-400 ${isOpen ? '-rotate-180' : 'rotate-0'}`}
              xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </span>
        </button>
      </dt>
      <dd className={`mt-2 pr-12 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="pt-2 text-base text-slate-300">{answer}</p>
      </dd>
    </div>
  );
};


const GeneratedRecipe: React.FC<GeneratedRecipeProps> = ({ recipe, imageUrls }) => {
  const ingredientsText = recipe.ingredients.join('\n');
  const instructionsText = recipe.instructions.map((step, i) => `${i + 1}. ${step.replace(/^\d+\.?\s*/, '')}`).join('\n');
  const fullRecipeText = `
Title: ${recipe.title}

${recipe.description}

Story:
${recipe.story}

---

INGREDIENTS:
${ingredientsText}

---

INSTRUCTIONS:
${instructionsText}

---

Prep Time: ${recipe.prepTime}
Cook Time: ${recipe.cookTime}
Servings: ${recipe.servings}

---

Kitchen Notes:
${recipe.kitchenNotes}

---

Expert Tips:
${recipe.expertTips}
`;

  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <article className="max-w-4xl mx-auto bg-slate-800/50 rounded-lg shadow-xl overflow-hidden animate-fade-in">
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{recipe.title}</h1>
          <CopyButton textToCopy={recipe.title} />
        </div>
        <p className="text-lg text-slate-300 mb-6">{recipe.description}</p>
      </div>
      
      {imageUrls && imageUrls.length > 0 && (
        <div className="px-6 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {imageUrls.map((url, index) => {
              const sanitizedTitle = recipe.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
              const filename = `${sanitizedTitle}_${index + 1}.jpeg`;
              return (
                <div key={index} className="relative group overflow-hidden rounded-lg">
                  <img
                    src={url}
                    alt={`${recipe.title} - view ${index + 1}`}
                    className="w-full aspect-square object-cover shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:brightness-75"
                  />
                  <button
                    onClick={() => handleDownload(url, filename)}
                    className="absolute top-3 right-3 p-2 bg-slate-900/60 rounded-full text-white hover:bg-slate-900/90 focus:outline-none focus:ring-2 focus:ring-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-label={`Download image ${index + 1}`}
                  >
                    <Icon name="download" className="h-5 w-5" />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}
      
      <div className="p-6 sm:p-8 space-y-8">
        <p className="text-slate-300 italic leading-relaxed">{recipe.story}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-slate-700/50 p-4 rounded-lg">
                <p className="text-sm font-medium text-slate-400">Prep Time</p>
                <p className="text-lg font-semibold text-white">{recipe.prepTime}</p>
            </div>
            <div className="bg-slate-700/50 p-4 rounded-lg">
                <p className="text-sm font-medium text-slate-400">Cook Time</p>
                <p className="text-lg font-semibold text-white">{recipe.cookTime}</p>
            </div>
            <div className="bg-slate-700/50 p-4 rounded-lg">
                <p className="text-sm font-medium text-slate-400">Servings</p>
                <p className="text-lg font-semibold text-white">{recipe.servings}</p>
            </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <SectionHeader title="Ingredients" textToCopy={ingredientsText} />
                <ul className="space-y-2 text-slate-300 list-disc list-inside">
                    {recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </div>
            
            <div>
                <SectionHeader title="Instructions" textToCopy={instructionsText} />
                <ol className="space-y-4 text-slate-300 list-decimal list-inside">
                    {recipe.instructions.map((step, index) => <li key={index} className="pl-2">{step.replace(/^\d+\.?\s*/, '')}</li>)}
                </ol>
            </div>
        </div>
        
        {recipe.kitchenNotes && (
            <div>
                <h3 className="text-xl font-bold text-white mb-2">Kitchen Notes</h3>
                <p className="text-slate-300">{recipe.kitchenNotes}</p>
            </div>
        )}
        
        {recipe.expertTips && (
            <div className="bg-primary-900/20 border-l-4 border-primary-500 p-4 rounded-r-lg">
                <h3 className="text-xl font-bold text-primary-300 mb-2">Expert Tips</h3>
                <p className="text-slate-300">{recipe.expertTips}</p>
            </div>
        )}

        {recipe.recipeFAQ && recipe.recipeFAQ.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Recipe Questions Answered</h3>
            <dl>
              {recipe.recipeFAQ.map((faq, index) => (
                <RecipeFAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </dl>
          </div>
        )}

        <div className="pt-6 border-t border-slate-700 flex justify-end">
             <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400">Copy Full Recipe</span>
                <CopyButton textToCopy={fullRecipeText} />
             </div>
        </div>
      </div>
    </article>
  );
};

export default GeneratedRecipe;