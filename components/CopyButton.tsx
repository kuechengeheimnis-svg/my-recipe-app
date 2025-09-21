
import React, { useState, useCallback } from 'react';
import Icon from './Icon';

interface CopyButtonProps {
  textToCopy: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ textToCopy }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [textToCopy]);

  return (
    <button
      onClick={handleCopy}
      className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
      aria-label="Copy to clipboard"
    >
      {isCopied ? (
        <Icon name="check" className="h-5 w-5 text-primary-400" />
      ) : (
        <Icon name="copy" className="h-5 w-5" />
      )}
    </button>
  );
};

export default CopyButton;
