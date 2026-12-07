export enum ServiceSlug {
  DATA_FOUNDATIONS = "data-foundations",
  DATA_MODERNIZATION = "data-modernization",
  DATA_OPERATIONS = "data-operations",
  DECISION_INTELLIGENCE = "decision-intelligence",
  GEN_AI = "gen-ai",
  CLOUD_PLATFORM_SERVICES = "cloud-platform-services",
  CLOUD_SECURITY_GOVERNANCE = "cloud-security-governance",
  INFRASTRUCTURE_SERVICES = "infrastructure-services",
  APPLICATION_ENGINEERING = "application-engineering",
  ERP_SERVICES = "erp-services",
  TECHNOLOGY_STAFFING = "technology-staffing",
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
  [ServiceSlug.GEN_AI]: "Gen AI",
  [ServiceSlug.CLOUD_PLATFORM_SERVICES]: "Cloud Platform Services",
  [ServiceSlug.CLOUD_SECURITY_GOVERNANCE]: "Cloud Security & Governance",
  [ServiceSlug.INFRASTRUCTURE_SERVICES]: "Infrastructure Services",
  [ServiceSlug.APPLICATION_ENGINEERING]: "Application Engineering",
  [ServiceSlug.ERP_SERVICES]: "ERP Services",
  [ServiceSlug.TECHNOLOGY_STAFFING]: "Technology Staffing",
};
