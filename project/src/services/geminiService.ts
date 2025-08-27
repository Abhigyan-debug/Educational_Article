import { GoogleGenerativeAI } from '@google/generative-ai';
import { ContentRequest, GeneratedContent, ContentSection } from '../types';

class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;
  private model: any = null;

  initialize(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async generateContent(request: ContentRequest): Promise<GeneratedContent> {
    if (!this.model) {
      throw new Error('Gemini API not initialized. Please provide your API key.');
    }

    const prompt = this.buildPrompt(request);
    
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      return this.parseGeneratedContent(text, request);
    } catch (error) {
      console.error('Error generating content:', error);
      throw new Error('Failed to generate content. Please check your API key and try again.');
    }
  }

  private buildPrompt(request: ContentRequest): string {
    const {
      syllabusOutline,
      keywords,
      tone,
      depth,
      structure,
      audience,
      sections,
      includeExamples,
      includeFurtherReading,
      wordCount
    } = request;

    return `
Generate a comprehensive educational guide with the following specifications:

**SYLLABUS/TOPIC OUTLINE:**
${syllabusOutline}

**KEYWORDS TO FOCUS ON:**
${keywords.join(', ')}

**CONTENT SPECIFICATIONS:**
- Tone: ${tone}
- Depth: ${depth}
- Structure: ${structure}
- Target Audience: ${audience}
- Approximate Word Count: ${wordCount}

**REQUIRED SECTIONS:**
${sections.map(section => `- ${section}`).join('\n')}

**ADDITIONAL REQUIREMENTS:**
${includeExamples ? '- Include practical examples and case studies' : ''}
${includeFurtherReading ? '- Provide further reading recommendations' : ''}

**OUTPUT FORMAT:**
Please structure the content as follows:
1. Start with a compelling title
2. Begin each major section with "## SECTION: [Section Title]"
3. Use "### SUBSECTION: [Subsection Title]" for subsections
4. Mark examples with "**EXAMPLE:**"
5. Mark references with "**REFERENCES:**"
6. Ensure smooth transitions between sections
7. Include actionable insights and takeaways

Generate comprehensive, well-researched content that would be suitable for academic or professional use.
    `;
  }

  private parseGeneratedContent(text: string, request: ContentRequest): GeneratedContent {
    const lines = text.split('\n');
    let currentSection: ContentSection | null = null;
    const sections: ContentSection[] = [];
    let title = 'Generated Content';

    // Extract title from first line or first heading
    const titleMatch = lines.find(line => line.trim() && !line.startsWith('##'));
    if (titleMatch) {
      title = titleMatch.replace(/^#\s*/, '').trim();
    }

    for (const line of lines) {
      if (line.startsWith('## SECTION:')) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          id: crypto.randomUUID(),
          title: line.replace('## SECTION:', '').trim(),
          content: '',
          subsections: [],
          examples: [],
          references: []
        };
      } else if (line.startsWith('### SUBSECTION:') && currentSection) {
        const subsectionTitle = line.replace('### SUBSECTION:', '').trim();
        currentSection.subsections.push({
          id: crypto.randomUUID(),
          title: subsectionTitle,
          content: ''
        });
      } else if (line.startsWith('**EXAMPLE:**') && currentSection) {
        currentSection.examples.push(line.replace('**EXAMPLE:**', '').trim());
      } else if (line.startsWith('**REFERENCES:**') && currentSection) {
        currentSection.references.push(line.replace('**REFERENCES:**', '').trim());
      } else if (currentSection && line.trim()) {
        if (currentSection.subsections.length > 0) {
          const lastSubsection = currentSection.subsections[currentSection.subsections.length - 1];
          lastSubsection.content += line + '\n';
        } else {
          currentSection.content += line + '\n';
        }
      }
    }

    if (currentSection) {
      sections.push(currentSection);
    }

    // Calculate word count and reading time
    const wordCount = text.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200); // Average reading speed

    return {
      id: crypto.randomUUID(),
      title,
      sections,
      metadata: {
        generatedAt: new Date(),
        wordCount,
        readingTime,
        request
      }
    };
  }
}

export const geminiService = new GeminiService();