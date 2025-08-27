import React, { useState } from 'react';
import { FileText, Download, Edit, Eye, Clock, BookOpen } from 'lucide-react';
import { GeneratedContent } from '../types';
import { PDFService } from '../services/pdfService';
import { ContentEditor } from './ContentEditor';

interface ContentDisplayProps {
  content: GeneratedContent | null;
  onEdit: (content: GeneratedContent) => void;
}

export const ContentDisplay: React.FC<ContentDisplayProps> = ({ content, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editableContent, setEditableContent] = useState<GeneratedContent | null>(null);

  if (!content) {
    return (
      <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Content Generated</h3>
        <p className="text-gray-500">
          Fill out the form on the left and click "Generate Content" to create your structured guide.
        </p>
      </div>
    );
  }

  const handleEdit = () => {
    setEditableContent({ ...content });
    setIsEditing(true);
  };

  const handleSaveEdit = (updatedContent: GeneratedContent) => {
    onEdit(updatedContent);
    setIsEditing(false);
    setEditableContent(null);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditableContent(null);
  };

  const handleDownloadPDF = async () => {
    try {
      await PDFService.generatePDF(content);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  if (isEditing && editableContent) {
    return (
      <ContentEditor
        content={editableContent}
        onSave={handleSaveEdit}
        onCancel={handleCancelEdit}
      />
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">{content.title}</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit
            </button>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              PDF
            </button>
          </div>
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>{content.metadata.wordCount} words</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{content.metadata.readingTime} min read</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>Generated on {content.metadata.generatedAt.toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="prose prose-gray max-w-none">
          {content.sections.map((section, sectionIndex) => (
            <div key={section.id} className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                {section.title}
              </h2>
              
              {section.content && (
                <div className="mb-4 text-gray-700 leading-relaxed">
                  {section.content.split('\n').map((paragraph, pIndex) => (
                    paragraph.trim() && (
                      <p key={pIndex} className="mb-3">{paragraph}</p>
                    )
                  ))}
                </div>
              )}

              {section.subsections.map((subsection, subIndex) => (
                <div key={subsection.id} className="mb-6 ml-4">
                  <h3 className="text-lg font-medium text-gray-800 mb-3">
                    {subsection.title}
                  </h3>
                  <div className="text-gray-700 leading-relaxed">
                    {subsection.content.split('\n').map((paragraph, pIndex) => (
                      paragraph.trim() && (
                        <p key={pIndex} className="mb-3">{paragraph}</p>
                      )
                    ))}
                  </div>
                </div>
              ))}

              {section.examples.length > 0 && (
                <div className="mb-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <h4 className="font-medium text-emerald-800 mb-3">Examples</h4>
                  <ul className="space-y-2">
                    {section.examples.map((example, exIndex) => (
                      <li key={exIndex} className="text-emerald-700 leading-relaxed">
                        • {example}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {section.references.length > 0 && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-3">Further Reading</h4>
                  <ul className="space-y-2">
                    {section.references.map((reference, refIndex) => (
                      <li key={refIndex} className="text-blue-700 leading-relaxed">
                        • {reference}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};