export interface PlantDiagnosis {
  plantName: string;
  diseaseName: string;
  isHealthy: boolean;
  riskLevel: 'Low' | 'Medium' | 'High';
  description: string;
  treatment: string[];
  prevention: string[];
  recommendedMedicine: string[]; // New field for specific drugs/chemicals
  date?: string;
  imageUrl?: string;
}

export interface DiagnosisHistoryItem extends PlantDiagnosis {
  id: string;
  date: string;
}

export enum Tab {
  Home = 'HOME',
  History = 'HISTORY',
  Tips = 'TIPS',
  About = 'ABOUT'
}