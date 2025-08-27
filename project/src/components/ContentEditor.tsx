import React, { useState } from 'react';
import { Save, X, Plus, Trash2 } from 'lucide-react';
import { GeneratedContent, ContentSection } from '../types';

interface ContentEditorProps {
  content: GeneratedContent;
  onSave: (content: GeneratedContent) => void;
  onCancel: () => void;
}

export const ContentEditor: React.FC<ContentEditorProps> = ({ content, onSave, onCancel }) => {
  const [editedContent, setEditedContent] = useState<GeneratedContent>({ ...content });

  const updateTitle = (title: string) => {
    setEditedContent(prev => ({ ...prev, title }));
  };

  const updateSection = (sectionId: string, updates: Partial<ContentSection>) => {
    setEditedContent(prev => ({
      ...prev,
      sections: prev.sections.map(section =>
        section.id === sectionId ? { ...section, ...updates } : section
      )
    }));
  };

  const addSection = () => {
    const newSection: ContentSection = {
      id: crypto.randomUUID(),
      title: 'New Section',
      content: '',
      subsections: [],
      examples: [],
      references: []
    };
    setEditedContent(prev => ({
      ...prev,
      sections: [...prev.sections, newSection]
    }));
  };

  const removeSection = (sectionId: string) => {
    setEditedContent(prev => ({
      ...prev,
      sections: prev.sections.filter(section => section.id !== sectionId)
    }));
  };

  const addExample = (sectionId: string) => {
    updateSection(sectionId, {
      examples: [...editedContent.sections.find(s => s.id === sectionId)!.examples, '']
    });
  };

  const updateExample = (sectionId: string, exampleIndex: number, value: string) => {
    const section = editedContent.sections.find(s => s.id === sectionId)!;
    const newExamples = [...section.examples];
    newExamples[exampleIndex] = value;
    updateSection(sectionId, { examples: newExamples });
  };

  const removeExample = (sectionId: string, exampleIndex: number) => {
    const section = editedContent.sections.find(s => s.id === sectionId)!;
    updateSection(sectionId, {
      examples: section.examples.filter((_, index) => index !== exampleIndex)
    });
  };

  const addReference = (sectionId: string) => {
    updateSection(sectionId, {
      references: [...editedContent.sections.find(s => s.id === sectionId)!.references, '']
    });
  };

  const updateReference = (sectionId: string, refIndex: number, value: string) => {
    const section = editedContent.sections.find(s => s.id === sectionId)!;
    const newReferences = [...section.references];
    newReferences[refIndex] = value;
    updateSection(sectionId, { references: newReferences });
  };

  const removeReference = (sectionId: string, refIndex: number) => {
    const section = editedContent.sections.find(s => s.id === sectionId)!;
    updateSection(sectionId, {
      references: section.references.filter((_, index) => index !== refIndex)
    });
  };

  const handleSave = () => {
    const updatedContent = {
      ...editedContent,
      metadata: {
        ...editedContent.metadata,
        wordCount: editedContent.sections.reduce((total, section) => {
          return total + section.content.split(/\s+/).length + 
                 section.subsections.reduce((subTotal, sub) => subTotal + sub.content.split(/\s+/).length, 0);
        }, 0)
      }
    };
    onSave(updatedContent);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <input
            type="text"
            value={editedContent.title}
            onChange={(e) => updateTitle(e.target.value)}
            className="text-2xl font-bold text-gray-900 border-none outline-none bg-transparent flex-1 mr-4"
            placeholder="Enter title..."
          />
          <div className="flex items-center gap-2">
            <button
              onClick={onCancel}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Content Editor */}
      <div className="p-6 space-y-8">
        {editedContent.sections.map((section, sectionIndex) => (
          <div key={section.id} className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <input
                type="text"
                value={section.title}
                onChange={(e) => updateSection(section.id, { title: e.target.value })}
                className="text-xl font-semibold text-gray-900 border-none outline-none bg-transparent flex-1"
                placeholder="Section title..."
              />
              <button
                onClick={() => removeSection(section.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea
                  value={section.content}
                  onChange={(e) => updateSection(section.id, { content: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  rows={6}
                  placeholder="Section content..."
                />
              </div>

              {/* Examples */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Examples</label>
                  <button
                    onClick={() => addExample(section.id)}
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700"
                  >
                    <Plus className="w-4 h-4" />
                    Add Example
                  </button>
                </div>
                <div className="space-y-2">
                  {section.examples.map((example, exampleIndex) => (
                    <div key={exampleIndex} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={example}
                        onChange={(e) => updateExample(section.id, exampleIndex, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        placeholder="Example..."
                      />
                      <button
                        onClick={() => removeExample(section.id, exampleIndex)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* References */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Further Reading</label>
                  <button
                    onClick={() => addReference(section.id)}
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700"
                  >
                    <Plus className="w-4 h-4" />
                    Add Reference
                  </button>
                </div>
                <div className="space-y-2">
                  {section.references.map((reference, refIndex) => (
                    <div key={refIndex} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={reference}
                        onChange={(e) => updateReference(section.id, refIndex, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        placeholder="Reference..."
                      />
                      <button
                        onClick={() => removeReference(section.id, refIndex)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Add Section Button */}
        <button
          onClick={addSection}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Section
        </button>
      </div>
    </div>
  );
};