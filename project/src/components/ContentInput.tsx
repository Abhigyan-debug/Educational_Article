import React from 'react';
import { Book, Tag, Users, Settings } from 'lucide-react';
import { ContentRequest } from '../types';

interface ContentInputProps {
  request: ContentRequest;
  onChange: (updates: Partial<ContentRequest>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const ContentInput: React.FC<ContentInputProps> = ({
  request,
  onChange,
  onGenerate,
  isGenerating
}) => {
  const handleKeywordChange = (value: string) => {
    const keywords = value.split(',').map(k => k.trim()).filter(k => k.length > 0);
    onChange({ keywords });
  };

  const handleSectionChange = (value: string) => {
    const sections = value.split('\n').map(s => s.trim()).filter(s => s.length > 0);
    onChange({ sections });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Book className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-semibold text-gray-900">Content Specification</h2>
      </div>

      <div className="space-y-6">
        {/* Syllabus Outline */}
        <div>
          <label htmlFor="syllabus" className="block text-sm font-medium text-gray-700 mb-2">
            Syllabus Outline or Topic Description
          </label>
          <textarea
            id="syllabus"
            value={request.syllabusOutline}
            onChange={(e) => onChange({ syllabusOutline: e.target.value })}
            placeholder="Enter your syllabus outline, course description, or main topic to expand upon..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
            rows={4}
          />
        </div>

        {/* Keywords */}
        <div>
          <label htmlFor="keywords" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Tag className="w-4 h-4" />
            Key Terms & Concepts
          </label>
          <input
            type="text"
            id="keywords"
            value={request.keywords.join(', ')}
            onChange={(e) => handleKeywordChange(e.target.value)}
            placeholder="machine learning, algorithms, data structures, neural networks..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
          <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
        </div>

        {/* Configuration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
            <select
              value={request.tone}
              onChange={(e) => onChange({ tone: e.target.value as ContentRequest['tone'] })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            >
              <option value="academic">Academic</option>
              <option value="professional">Professional</option>
              <option value="conversational">Conversational</option>
              <option value="engaging">Engaging</option>
            </select>
          </div>

          {/* Depth */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Depth Level</label>
            <select
              value={request.depth}
              onChange={(e) => onChange({ depth: e.target.value as ContentRequest['depth'] })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            >
              <option value="introductory">Introductory</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="comprehensive">Comprehensive</option>
            </select>
          </div>

          {/* Structure */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Structure Type</label>
            <select
              value={request.structure}
              onChange={(e) => onChange({ structure: e.target.value as ContentRequest['structure'] })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            >
              <option value="traditional">Traditional</option>
              <option value="modular">Modular</option>
              <option value="narrative">Narrative</option>
              <option value="reference">Reference Guide</option>
            </select>
          </div>

          {/* Word Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Target Word Count</label>
            <select
              value={request.wordCount}
              onChange={(e) => onChange({ wordCount: parseInt(e.target.value) })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            >
              <option value={500}>500 words (Brief)</option>
              <option value={1000}>1,000 words (Short)</option>
              <option value={2000}>2,000 words (Medium)</option>
              <option value={3000}>3,000 words (Long)</option>
              <option value={5000}>5,000 words (Comprehensive)</option>
            </select>
          </div>
        </div>

        {/* Target Audience */}
        <div>
          <label htmlFor="audience" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Users className="w-4 h-4" />
            Target Audience
          </label>
          <input
            type="text"
            id="audience"
            value={request.audience}
            onChange={(e) => onChange({ audience: e.target.value })}
            placeholder="undergraduate students, professionals, beginners..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Required Sections */}
        <div>
          <label htmlFor="sections" className="block text-sm font-medium text-gray-700 mb-2">
            Required Sections
          </label>
          <textarea
            id="sections"
            value={request.sections.join('\n')}
            onChange={(e) => handleSectionChange(e.target.value)}
            placeholder="Introduction&#10;Methodology&#10;Key Concepts&#10;Applications&#10;Conclusion"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
            rows={4}
          />
          <p className="text-xs text-gray-500 mt-1">Enter one section per line</p>
        </div>

        {/* Options */}
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={request.includeExamples}
              onChange={(e) => onChange({ includeExamples: e.target.checked })}
              className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <span className="text-sm text-gray-700">Include Examples</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={request.includeFurtherReading}
              onChange={(e) => onChange({ includeFurtherReading: e.target.checked })}
              className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <span className="text-sm text-gray-700">Include Further Reading</span>
          </label>
        </div>

        {/* Generate Button */}
        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={onGenerate}
            disabled={isGenerating || !request.syllabusOutline.trim()}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Settings className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Generating Content...' : 'Generate Content'}
          </button>
        </div>
      </div>
    </div>
  );
};