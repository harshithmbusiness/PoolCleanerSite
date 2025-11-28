export enum ServiceType {
  MAINTENANCE = 'MAINTENANCE',
  REPAIR = 'REPAIR',
  SHOCK = 'SHOCK',
  INSPECTION = 'INSPECTION'
}

export interface ServicePackage {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface AiDiagnosisResponse {
  diagnosis: string;
  recommendedService: string;
  estimatedCostRange: string;
  urgencyLevel: 'Low' | 'Medium' | 'Critical';
  reasoning: string;
}

export interface NavItem {
  label: string;
  href: string;
}