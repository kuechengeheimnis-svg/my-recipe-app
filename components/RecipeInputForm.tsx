import React from 'react';
import { Profile } from '../types';

interface RecipeInputFormProps {
  recipeInput: string;
  setRecipeInput: (value: string) => void;
  language: string;
  setLanguage: (value: string) => void;
  kitchenDetails: string;
  setKitchenDetails: (value: string) => void;
  personaDetails: string;
  setPersonaDetails: (value: string) => void;
  articleStructure: string;
  setArticleStructure: (value:string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  profiles: Profile[];
  selectedProfileName: string;
  newProfileName: string;
  setNewProfileName: (value: string) => void;
  onSelectProfile: (name: string) => void;
  onSaveProfile: () => void;
  onDeleteProfile: () => void;
}

const RecipeInputForm: React.FC<RecipeInputFormProps> = ({
  recipeInput,
  setRecipeInput,
  language,
  setLanguage,
  kitchenDetails,
  setKitchenDetails,
  personaDetails,
  setPersonaDetails,
  articleStructure,
  setArticleStructure,
  onSubmit,
  isLoading,
  profiles,
  selectedProfileName,
  newProfileName,
  setNewProfileName,
  onSelectProfile,
  onSaveProfile,
  onDeleteProfile,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="recipe-input" className="block text-sm font-medium leading-6 text-slate-300">
          Recipe Name or Link
        </label>
        <div className="mt-2">
          <input
            type="text"
            id="recipe-input"
            value={recipeInput}
            onChange={(e) => setRecipeInput(e.target.value)}
            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-sm sm:leading-6 transition"
            placeholder="e.g., Chocolate Chip Cookies or https://example.com/recipe"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="language-select" className="block text-sm font-medium leading-6 text-slate-300">
          Language
        </label>
        <div className="mt-2">
          <select
            id="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-sm sm:leading-6 transition"
          >
            <option value="English">English</option>
            <option value="German">German</option>
          </select>
        </div>
      </div>

      <div className="space-y-4 rounded-lg border border-slate-700 bg-slate-800/50 p-4">
        <h3 className="text-lg font-semibold text-white">Profiles</h3>
        <p className="text-sm text-slate-400">Save and load your kitchen, persona, and structure settings.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label htmlFor="profile-select" className="block text-sm font-medium leading-6 text-slate-300">
                    Load Profile
                </label>
                <div className="mt-2 flex items-center gap-2">
                    <select
                        id="profile-select"
                        value={selectedProfileName}
                        onChange={(e) => onSelectProfile(e.target.value)}
                        className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-sm sm:leading-6 transition"
                    >
                        {profiles.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
                    </select>
                    <button
                        type="button"
                        onClick={onDeleteProfile}
                        disabled={!selectedProfileName || profiles.length <= 1}
                        className="p-2 rounded-md text-slate-400 hover:text-red-400 hover:bg-red-900/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-colors"
                        aria-label="Delete selected profile"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09.921-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                    </button>
                </div>
            </div>

            <div>
                 <label htmlFor="new-profile-name" className="block text-sm font-medium leading-6 text-slate-300">
                    Save Current Settings As
                </label>
                <div className="mt-2 flex items-center gap-2">
                    <input
                        type="text"
                        id="new-profile-name"
                        value={newProfileName}
                        onChange={(e) => setNewProfileName(e.target.value)}
                        className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-sm sm:leading-6 transition"
                        placeholder="e.g., Quick & Easy Weeknight"
                    />
                    <button
                        type="button"
                        onClick={onSaveProfile}
                        disabled={!newProfileName.trim()}
                        className="rounded-md bg-slate-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
      </div>

      <div>
        <label htmlFor="kitchen-details" className="block text-sm font-medium leading-6 text-slate-300">
          Kitchen Details (for image generation)
        </label>
        <div className="mt-2">
          <textarea
            id="kitchen-details"
            rows={3}
            value={kitchenDetails}
            onChange={(e) => setKitchenDetails(e.target.value)}
            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-sm sm:leading-6 transition"
            placeholder="e.g., A bright, modern kitchen with marble countertops and stainless steel appliances."
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="persona-details" className="block text-sm font-medium leading-6 text-slate-300">
          Persona Details
        </label>
        <div className="mt-2">
          <textarea
            id="persona-details"
            rows={2}
            value={personaDetails}
            onChange={(e) => setPersonaDetails(e.target.value)}
            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-sm sm:leading-6 transition"
            placeholder="e.g., A friendly, encouraging tone for a beginner cook."
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="article-structure" className="block text-sm font-medium leading-6 text-slate-300">
          Article Structure
        </label>
        <div className="mt-2">
          <textarea
            id="article-structure"
            rows={3}
            value={articleStructure}
            onChange={(e) => setArticleStructure(e.target.value)}
            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-sm sm:leading-6 transition"
            placeholder="e.g., Start with a short personal story. Add a section for 'Expert Tips'."
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading || !recipeInput}
          className="rounded-md bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Generating...' : 'Generate Recipe'}
        </button>
      </div>
    </form>
  );
};

export default RecipeInputForm;
