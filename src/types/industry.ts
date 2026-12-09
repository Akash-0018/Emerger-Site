export interface IndustryCapability {
  num: string;
  title: string;
  description: string;
}

export interface IndustryDiagram {
  cardImages?: {
    top: string;
    middle: string;
    bottom: string;
  };
  topCard: {
    title: string;
    items: string[];
  };
  middleCard: {
    title: string;
    moreLabel: string;
  };
  bottomCard: {
    title: string;
    checks: string[];
  };
}

export interface IndustryDetailData {
  slug: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  capabilitiesEyebrow: string;
  capabilitiesTitlePrefix: string;
  capabilitiesTitleHighlight: string;
  capabilities: IndustryCapability[];
  diagram: IndustryDiagram;
  ctaEyebrow: string;
  ctaTitlePrefix: string;
  ctaTitleHighlight: string;
  ctaTitleSuffix?: string;
  ctaButtonLabel: string;
}
