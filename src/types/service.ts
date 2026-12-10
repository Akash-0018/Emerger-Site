export interface ValuePillar {
  num: string;
  title: string;
  description: string;
}

export interface ErpPartnerLogo {
  name: string;
  src: string;
}

export interface ErpPlatformsSection {
  introBlue: string;
  introBold: string;
  introRest: string;
  partners: ErpPartnerLogo[];
}

export interface ServiceDetailData {
  slug: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  description: string;
  heroImage: string;
  heroVideo?: string;
  heroImageAlt: string;
  valueSectionPrefix: string;
  valueSectionSuffix: string;
  valuePillars: ValuePillar[];
  showCardArrow?: boolean;
  erpPlatforms?: ErpPlatformsSection;
  ctaEyebrow: string;
  ctaTitlePrefix: string;
  ctaTitleHighlight: string;
  ctaTitleSuffix?: string;
  ctaButtonLabel: string;
}
