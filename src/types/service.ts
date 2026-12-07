export interface ValuePillar {
  num: string;
  title: string;
  description: string;
}

export interface ServiceDetailData {
  slug: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  valueSectionPrefix: string;
  valueSectionSuffix: string;
  valuePillars: ValuePillar[];
  ctaEyebrow: string;
  ctaTitlePrefix: string;
  ctaTitleHighlight: string;
  ctaButtonLabel: string;
}
