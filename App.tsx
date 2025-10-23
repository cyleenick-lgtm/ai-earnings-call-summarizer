
import React, { useState, useCallback } from 'react';
import { summarizeTranscript } from './services/geminiService';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TranscriptInput } from './components/TranscriptInput';
import { SummaryDisplay } from './components/SummaryDisplay';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';

const App: React.FC = () => {
  const [transcript, setTranscript] = useState<string>('');
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = useCallback(async () => {
    if (!transcript.trim()) {
      setError('Please paste a transcript first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSummary(null);

    try {
      const result = await summarizeTranscript(transcript);
      setSummary(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the summary. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [transcript]);
  
  const handleClear = () => {
    setTranscript('');
    setSummary(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <HeroSection />

        <div className="max-w-4xl mx-auto bg-gray-800/50 rounded-xl shadow-lg p-6 md:p-8 border border-gray-700 backdrop-blur-sm">
          <TranscriptInput 
            value={transcript}
            onChange={setTranscript}
            disabled={isLoading}
          />

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleSummarize}
              disabled={!transcript || isLoading}
              className="w-full flex-1 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
            >
              {isLoading ? 'Summarizing...' : 'Generate Summary'}
            </button>
             <button
              onClick={handleClear}
              disabled={isLoading}
              className="w-full sm:w-auto bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
            >
              Clear
            </button>
          </div>
        </div>
        
        {isLoading && <Loader />}
        {error && <ErrorMessage message={error} />}

        {summary && (
           <div className="mt-10 max-w-4xl mx-auto bg-gray-800 rounded-xl shadow-lg p-6 md:p-8 border border-gray-700">
             <SummaryDisplay summaryText={summary} />
           </div>
        )}
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
