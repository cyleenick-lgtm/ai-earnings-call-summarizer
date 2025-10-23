
import React from 'react';

interface SummaryDisplayProps {
  summaryText: string;
}

export const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ summaryText }) => {
  const renderLine = (line: string, index: number) => {
    const trimmedLine = line.trim();

    if (trimmedLine.startsWith('#')) {
      return (
        <h2 key={index} className="text-2xl font-bold mt-6 mb-3 text-cyan-400 border-b-2 border-cyan-700 pb-2">
          {trimmedLine.substring(1).trim()}
        </h2>
      );
    }
    if (trimmedLine.startsWith('-') || trimmedLine.startsWith('•')) {
      return (
        <li key={index} className="ml-6 text-gray-300 list-none relative">
          <span className="absolute -left-5 top-1.5 text-cyan-400">•</span>
          {trimmedLine.substring(1).trim()}
        </li>
      );
    }
    if (trimmedLine.toLowerCase().startsWith('q:')) {
      return (
        <p key={index} className="mt-4">
          <span className="font-bold text-blue-400">Q:</span> {trimmedLine.substring(2).trim()}
        </p>
      );
    }
    if (trimmedLine.toLowerCase().startsWith('q.')) {
        return (
          <p key={index} className="mt-4">
            <span className="font-bold text-blue-400">Q.</span> {trimmedLine.substring(2).trim()}
          </p>
        );
      }
    if (trimmedLine.toLowerCase().startsWith('a:')) {
      return (
        <p key={index} className="mt-2 text-gray-300">
          <span className="font-bold text-green-400">A:</span> {trimmedLine.substring(2).trim()}
        </p>
      );
    }
    if (trimmedLine.toLowerCase().startsWith('a.')) {
        return (
          <p key={index} className="mt-2 text-gray-300">
            <span className="font-bold text-green-400">A.</span> {trimmedLine.substring(2).trim()}
          </p>
        );
      }
    if (trimmedLine.length > 0) {
      // For subheadings like "Communications Solutions"
      return <p key={index} className="text-gray-200 font-semibold mb-1 mt-3">{trimmedLine}</p>;
    }
    return null;
  };

  return (
    <div className="prose prose-invert max-w-none prose-p:my-1 prose-li:my-1">
        {summaryText.split('\n').map(renderLine)}
    </div>
  );
};
