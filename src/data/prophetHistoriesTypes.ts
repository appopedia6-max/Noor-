export interface ProphetEventDetail {
  heading: string;
  textEn: string;
  textUr: string;
}

export interface ProphetFullHistory {
  overviewEn: string[];
  overviewUr: string[];
  callingEn: string[];
  callingUr: string[];
  events: ProphetEventDetail[];
  wisdomEn: string[];
  wisdomUr: string[];
  duaArabic?: string;
  duaEn?: string;
  duaUr?: string;
  legacyEn: string[];
  legacyUr: string[];
}
