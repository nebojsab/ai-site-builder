export type SectionType = "hero" | "text" | "features" | "cta";

export interface HeroSection {
  id: string;
  type: "hero";
  heading: string;
  subheading?: string;
}

export interface TextSection {
  id: string;
  type: "text";
  content: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface FeaturesSection {
  id: string;
  type: "features";
  items: FeatureItem[];
}

export interface CTASection {
  id: string;
  type: "cta";
  heading: string;
  buttonText: string;
}

export type Section =
  | HeroSection
  | TextSection
  | FeaturesSection
  | CTASection;

export interface PageSchema {
  id: string;
  title: string;
  sections: Section[];
}
