
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary-500"></div>
      <p className="mt-4 text-lg text-slate-300">Generating your masterpiece...</p>
    </div>
  );
};

export default LoadingSpinner;
