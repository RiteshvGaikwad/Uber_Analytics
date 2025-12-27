
export enum ModuleId {
  PROJECT_OVERVIEW = 'project-overview',
  DATASET_SCHEMA = 'dataset-schema',
  DATA_CLEANING = 'data-cleaning',
  FEATURE_ENGINEERING = 'feature-engineering',
  PEAK_HOUR_ANALYSIS = 'peak-hour-analysis',
  TRIP_DISTANCE = 'trip-distance',
  FARE_PATTERNS = 'fare-patterns',
  SURGE_PRICING = 'surge-pricing',
  SQL_ANALYSIS = 'sql-analysis',
  DASHBOARD_DESIGN = 'dashboard-design',
  INSIGHT_STORYTELLING = 'insight-storytelling',
  RESUME_BUILDER = 'resume-builder',
  GITHUB_README = 'github-readme'
}

export interface RideData {
  hour: number;
  rides: number;
  avgFare: number;
  avgDistance: number;
  weekday: string;
}

export interface AnalysisState {
  currentModule: ModuleId;
}
