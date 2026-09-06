export type CategoryType = 'Medicine' | 'Hardware' | 'Code' | 'Document' | 'Blueprint' | 'Translation' | 'General';

export interface BoundingBox {
  x: number; // percentage 0-100
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
}

export interface MedicineDetails {
  activeSalt?: string;
  purpose: string;
  conditionsTreated: string[];
  howItWorks?: string;
  dosageGuidelines?: string;
  keyWarnings?: string[];
  sideEffects?: string[];
}

export interface ScanResult {
  id: string;
  title: string;
  category: CategoryType;
  timestamp: number;
  imageUrl: string;
  summary: string;
  keyInsights: string[];
  medicineDetails?: MedicineDetails;
  technicalDetails: {
    model: string;
    precision: string;
    npuCore: string;
    latencyMs: number;
    tokensPerSecond: number;
    ramUsageMb: number;
    confidence: number;
  };
  ocrText?: string;
  boundingBoxes?: BoundingBox[];
  followUps?: Array<{
    sender: 'user' | 'ai';
    message: string;
    timestamp: number;
  }>;
}

export interface SampleScene {
  id: string;
  title: string;
  category: CategoryType;
  description: string;
  imageUrl: string;
  presetResult: ScanResult;
}

export interface FlutterCodeFile {
  filename: string;
  path: string;
  language: string;
  description: string;
  code: string;
}
