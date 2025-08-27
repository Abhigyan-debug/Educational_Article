import jsPDF from 'jspdf';
import { GeneratedContent } from '../types';

export class PDFService {
  static async generatePDF(content: GeneratedContent): Promise<void> {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const lineHeight = 7;
    let yPosition = margin;

    // Helper function to add text with word wrapping
    const addWrappedText = (text: string, fontSize: number = 12, fontStyle: string = 'normal') => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', fontStyle);
      
      const words = text.split(' ');
      let line = '';
      
      for (const word of words) {
        const testLine = line + word + ' ';
        const textWidth = doc.getTextWidth(testLine);
        
        if (textWidth > pageWidth - 2 * margin && line !== '') {
          doc.text(line.trim(), margin, yPosition);
          line = word + ' ';
          yPosition += lineHeight;
          
          if (yPosition > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
          }
        } else {
          line = testLine;
        }
      }
      
      if (line.trim()) {
        doc.text(line.trim(), margin, yPosition);
        yPosition += lineHeight;
      }
    };

    const checkPageBreak = (space: number = lineHeight) => {
      if (yPosition + space > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
      }
    };

    // Title
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(content.title, margin, yPosition);
    yPosition += lineHeight * 2;

    // Metadata
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated on: ${content.metadata.generatedAt.toLocaleDateString()}`, margin, yPosition);
    yPosition += lineHeight;
    doc.text(`Word Count: ${content.metadata.wordCount} | Reading Time: ${content.metadata.readingTime} minutes`, margin, yPosition);
    yPosition += lineHeight * 2;

    // Content sections
    for (const section of content.sections) {
      checkPageBreak(lineHeight * 3);
      
      // Section title
      addWrappedText(section.title, 16, 'bold');
      yPosition += lineHeight;
      
      // Section content
      if (section.content) {
        addWrappedText(section.content);
        yPosition += lineHeight;
      }
      
      // Subsections
      for (const subsection of section.subsections) {
        checkPageBreak(lineHeight * 2);
        addWrappedText(subsection.title, 14, 'bold');
        yPosition += lineHeight;
        addWrappedText(subsection.content);
        yPosition += lineHeight;
      }
      
      // Examples
      if (section.examples.length > 0) {
        checkPageBreak(lineHeight * 2);
        addWrappedText('Examples:', 12, 'bold');
        yPosition += lineHeight;
        
        for (const example of section.examples) {
          addWrappedText(`• ${example}`);
          yPosition += lineHeight;
        }
      }
      
      // References
      if (section.references.length > 0) {
        checkPageBreak(lineHeight * 2);
        addWrappedText('Further Reading:', 12, 'bold');
        yPosition += lineHeight;
        
        for (const reference of section.references) {
          addWrappedText(`• ${reference}`);
          yPosition += lineHeight;
        }
      }
      
      yPosition += lineHeight;
    }

    // Save the PDF
    doc.save(`${content.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
  }
}