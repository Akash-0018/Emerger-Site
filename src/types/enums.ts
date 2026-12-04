export enum ServiceSlug {
  DATA_FOUNDATIONS = "data-foundations",
  DATA_MODERNIZATION = "data-modernization",
  DATA_OPERATIONS = "data-operations",
  DECISION_INTELLIGENCE = "decision-intelligence",
}

export enum OfficeCode {
  US = "US",
  IN = "IN",
  CA = "CA",
  AE = "AE",
}

export const SERVICE_LABELS: Record<ServiceSlug, string> = {
  [ServiceSlug.DATA_FOUNDATIONS]: "Data Foundations",
  [ServiceSlug.DATA_MODERNIZATION]: "Data Modernization",
  [ServiceSlug.DATA_OPERATIONS]: "Data Operations",
  [ServiceSlug.DECISION_INTELLIGENCE]: "Decision Intelligence",
};
