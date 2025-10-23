
import React from 'react';

interface TranscriptInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
}

export const TranscriptInput: React.FC<TranscriptInputProps> = ({ value, onChange, disabled }) => {
  return (
    <div>
      <label htmlFor="transcript-input" className="sr-only">
        Paste Transcript
      </label>
      <textarea
        id="transcript-input"
        rows={10}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full p-4 bg-gray-800 border-2 border-gray-600 rounded-lg text-gray-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300 placeholder-gray-500"
        placeholder="Paste your earnings call transcript here..."
      />
    </div>
  );
};
