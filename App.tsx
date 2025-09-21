import React, { useState, useCallback, useEffect } from 'react';
import { Recipe, Profile } from './types';
import { generateRecipeText, generateRecipeImage } from './services/geminiService';
import RecipeInputForm from './components/RecipeInputForm';
import GeneratedRecipe from './components/GeneratedRecipe';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [recipeInput, setRecipeInput] = useState('');
  const [language, setLanguage] = useState('English');

  // --- Profile Management State ---
  const [profiles, setProfiles] = useState<Profile[]>(() => {
    const savedProfiles = localStorage.getItem('bzm-recipe-profiles');
    if (savedProfiles) {
      try {
        const parsed = JSON.parse(savedProfiles);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : createDefaultProfile();
      } catch {
        return createDefaultProfile();
      }
    }
    return createDefaultProfile();
  });

  const [selectedProfileName, setSelectedProfileName] = useState<string>(profiles[0]?.name || 'Default');
  const [newProfileName, setNewProfileName] = useState<string>('');
  
  const [kitchenDetails, setKitchenDetails] = useState<string>('');
  const [personaDetails, setPersonaDetails] = useState<string>('');
  const [articleStructure, setArticleStructure] = useState<string>('');
  
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);
  const [generatedImageUrls, setGeneratedImageUrls] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- Profile Management Logic ---
  function createDefaultProfile(): Profile[] {
    return [{
        name: 'Default',
        kitchenDetails: 'My kitchen has an air fryer, a stand mixer, and features rustic wooden countertops with warm, natural lighting.',
        personaDetails: 'Write as a friendly home cook. The tone should be encouraging for beginners.',
        articleStructure: 'Start with a short, relatable story. Clearly list ingredients. Provide step-by-step instructions. End with a "Pro-Tips" section for variations.'
    }];
  }

  // Save profiles to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('bzm-recipe-profiles', JSON.stringify(profiles));
  }, [profiles]);

  // Handler to load a profile's data into the form
  const handleSelectProfile = useCallback((profileName: string) => {
    const profile = profiles.find(p => p.name === profileName);
    if (profile) {
      setKitchenDetails(profile.kitchenDetails);
      setPersonaDetails(profile.personaDetails);
      setArticleStructure(profile.articleStructure);
      setSelectedProfileName(profile.name);
    }
  }, [profiles]);

  // Load the selected profile's data on initial mount
  useEffect(() => {
    handleSelectProfile(selectedProfileName);
  }, [handleSelectProfile, selectedProfileName]);

  // Handler to save the current form data as a new or updated profile
  const handleSaveProfile = useCallback(() => {
    const name = newProfileName.trim();
    if (!name) {
      alert("Please enter a name for the profile.");
      return;
    }
    const existingProfileIndex = profiles.findIndex(p => p.name === name);
    const newProfileData: Profile = {
      name,
      kitchenDetails,
      personaDetails,
      articleStructure
    };

    if (existingProfileIndex !== -1) {
      const updatedProfiles = [...profiles];
      updatedProfiles[existingProfileIndex] = newProfileData;
      setProfiles(updatedProfiles);
    } else {
      setProfiles([...profiles, newProfileData]);
    }

    setSelectedProfileName(name);
    setNewProfileName('');
  }, [newProfileName, kitchenDetails, personaDetails, articleStructure, profiles]);

  // Handler to delete the currently selected profile
  const handleDeleteProfile = useCallback(() => {
    if (!selectedProfileName || profiles.length <= 1) {
      alert("You cannot delete the last profile.");
      return;
    }
    const newProfiles = profiles.filter(p => p.name !== selectedProfileName);
    setProfiles(newProfiles);
    const firstProfile = newProfiles[0];
    if (firstProfile) {
      handleSelectProfile(firstProfile.name);
    }
  }, [selectedProfileName, profiles, handleSelectProfile]);


  // --- Recipe Generation Logic ---
  const handleGenerateRecipe = useCallback(async () => {
    if (!recipeInput) return;
    setIsLoading(true);
    setError(null);
    setGeneratedRecipe(null);
    setGeneratedImageUrls([]);

    try {
      const recipeData = await generateRecipeText(recipeInput, kitchenDetails, personaDetails, articleStructure, language);
      setGeneratedRecipe(recipeData);

      if (recipeData && recipeData.visualDescription) {
        const imageUrls = await generateRecipeImage(recipeData.visualDescription, kitchenDetails);
        setGeneratedImageUrls(imageUrls);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [recipeInput, kitchenDetails, personaDetails, articleStructure, language]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            AI Recipe <span className="text-primary-400">Generator</span>
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-slate-400">
            Transform a recipe name or link into a beautifully crafted article, with an accurate image tailored to your kitchen.
          </p>
        </header>

        <section className="max-w-2xl mx-auto bg-slate-800 p-6 rounded-lg shadow-lg mb-12">
          <RecipeInputForm 
            recipeInput={recipeInput}
            setRecipeInput={setRecipeInput}
            language={language}
            setLanguage={setLanguage}
            kitchenDetails={kitchenDetails}
            setKitchenDetails={setKitchenDetails}
            personaDetails={personaDetails}
            setPersonaDetails={setPersonaDetails}
            articleStructure={articleStructure}
            setArticleStructure={setArticleStructure}
            onSubmit={handleGenerateRecipe}
            isLoading={isLoading}
            profiles={profiles}
            selectedProfileName={selectedProfileName}
            newProfileName={newProfileName}
            setNewProfileName={setNewProfileName}
            onSelectProfile={handleSelectProfile}
            onSaveProfile={handleSaveProfile}
            onDeleteProfile={handleDeleteProfile}
          />
        </section>

        <section id="result-section" className="min-h-[200px]">
          {isLoading && <LoadingSpinner />}
          {error && (
            <div className="max-w-2xl mx-auto bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Oh no! </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          {generatedRecipe && (generatedImageUrls.length > 0 || !generatedRecipe.visualDescription) && (
            <GeneratedRecipe recipe={generatedRecipe} imageUrls={generatedImageUrls} />
          )}
        </section>

      </main>
    </div>
  );
};

export default App;