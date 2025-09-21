import React, { useState } from 'react';

const FAQItem = ({ question, answer }: { question: string; answer: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-5 border-b border-slate-700">
      <dt>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-start justify-between text-left text-slate-300 group"
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${question.replace(/\s+/g, '-')}`}
        >
          <span className="text-base font-medium text-white group-hover:text-primary-400 transition-colors">{question}</span>
          <span className="ml-6 flex h-7 items-center">
            <svg
              className={`h-6 w-6 transform transition-transform duration-300 text-slate-400 group-hover:text-slate-200 ${isOpen ? '-rotate-180' : 'rotate-0'}`}
              xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </span>
        </button>
      </dt>
      <dd
        id={`faq-answer-${question.replace(/\s+/g, '-')}`}
        className={`mt-2 pr-12 overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className="pt-2 pb-2 text-base text-slate-400">{answer}</div>
      </dd>
    </div>
  );
};

const FAQ = () => {
    const faqData = [
        {
          question: "How does the AI Recipe Generator work?",
          answer: "You provide a recipe name or a link. The AI analyzes your input, scrapes data if it's a link, and then uses your persona and structure preferences to write a unique recipe article. It also generates four custom images based on your kitchen details."
        },
        {
          question: "What are 'Profiles' for?",
          answer: "Profiles allow you to save your 'Kitchen Details', 'Persona Details', and 'Article Structure' settings. This way, you don't have to re-type them every time. You can create different profiles for different styles, like 'Quick Weeknight Meals' or 'Fancy Baking Projects'."
        },
        {
          question: "Is my data saved anywhere?",
          answer: "Your Profile data is saved directly in your browser's local storage. It is not sent to or stored on any server, ensuring your settings remain private to you and your device."
        },
        {
          question: "Why can't I scrape some recipe links?",
          answer: "Scraping happens from your browser. Some websites have security features (CORS policies) that block this. In such cases, the app has a fallback where it gives the URL directly to the AI, which can usually still access the information."
        },
        {
          question: "How can I improve the image results?",
          answer: <p>Be descriptive in your "Kitchen Details"! Instead of just "my kitchen," try "A cozy, rustic kitchen with dark wood cabinets, a white marble countertop, and a small potted basil plant on the windowsill." The more detail, the better the AI can visualize it.</p>
        }
      ];

  return (
    <div className="mx-auto max-w-4xl py-12">
      <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        Frequently Asked Questions
      </h2>
      <div className="mt-8">
        <dl className="space-y-1">
          {faqData.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </dl>
      </div>
    </div>
  );
};

export default FAQ;
