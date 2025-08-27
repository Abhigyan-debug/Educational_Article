import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Key } from 'lucide-react';
import { ContentRequest, GeneratedContent } from './types';
import { ContentInput } from './components/ContentInput';
import { ContentDisplay } from './components/ContentDisplay';
import { ApiKeyModal } from './components/ApiKeyModal';
import { geminiService } from './services/geminiService';

const defaultRequest: ContentRequest = {
  syllabusOutline: '',
  keywords: [],
  tone: 'academic',
  depth: 'intermediate',
  structure: 'traditional',
  audience: 'students and professionals',
  sections: ['Introduction', 'Key Concepts', 'Applications', 'Conclusion'],
  includeExamples: true,
  includeFurtherReading: true,
  wordCount: 2000
};

function App() {
  const [request, setRequest] = useState<ContentRequest>(defaultRequest);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);

  useEffect(() => {
    const savedApiKey = localStorage.getItem('gemini_api_key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
      geminiService.initialize(savedApiKey);
    } else {
      setShowApiKeyModal(true);
    }
  }, []);

  const handleApiKeySubmit = (newApiKey: string) => {
    setApiKey(newApiKey);
    localStorage.setItem('gemini_api_key', newApiKey);
    geminiService.initialize(newApiKey);
  };

  const handleRequestChange = (updates: Partial<ContentRequest>) => {
    setRequest(prev => ({ ...prev, ...updates }));
  };

  const handleGenerate = async () => {
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }

    setIsGenerating(true);
    try {
      const content = await geminiService.generateContent(request);
      setGeneratedContent(content);
    } catch (error) {
      console.error('Error generating content:', error);
      alert(error instanceof Error ? error.message : 'Failed to generate content');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleContentEdit = (updatedContent: GeneratedContent) => {
    setGeneratedContent(updatedContent);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-indigo-600 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Academic Content Generator</h1>
                <p className="text-xs text-gray-500">Transform syllabi into structured guides</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowApiKeyModal(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Key className="w-4 h-4" />
                API Key
              </button>
              <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Powered by Gemini</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="space-y-6">
            <ContentInput
              request={request}
              onChange={handleRequestChange}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>

          {/* Output Panel */}
          <div>
            <ContentDisplay
              content={generatedContent}
              onEdit={handleContentEdit}
            />
          </div>
        </div>
      </main>

      <ApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
        onSubmit={handleApiKeySubmit}
      />

      {isGenerating && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full mx-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-indigo-600 animate-pulse" />
              <div>
                <h3 className="font-semibold text-gray-900">Generating Content</h3>
                <p className="text-sm text-gray-500">This may take a few moments...</p>
              </div>
            </div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-indigo-600 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;