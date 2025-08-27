export interface ContentRequest {
  syllabusOutline: string;
  keywords: string[];
  tone: 'academic' | 'conversational' | 'professional' | 'engaging';
  depth: 'introductory' | 'intermediate' | 'advanced' | 'comprehensive';
  structure: 'traditional' | 'modular' | 'narrative' | 'reference';
  audience: string;
  sections: string[];
  includeExamples: boolean;
  includeFurtherReading: boolean;
  wordCount: number;
}

export interface GeneratedContent {
  id: string;
  title: string;
  sections: ContentSection[];
  metadata: {
    generatedAt: Date;
    wordCount: number;
    readingTime: number;
    request: ContentRequest;
  };
}

export interface ContentSection {
  id: string;
  title: string;
  content: string;
  subsections: ContentSubsection[];
  examples: string[];
  references: string[];
}

export interface ContentSubsection {
  id: string;
  title: string;
  content: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  config: Partial<ContentRequest>;
}