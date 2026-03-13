export interface Project {
  id: number;
  name: string;
  type: "Public" | "Commercial" | "Hospitality" | "Residential";
  location: string;
  state: string;
  year: number;
}

export interface DesignStep {
  step: number;
  title: string;
  description: string;
}

export interface StudioData {
  name: string;
  tagline: string;
  type: string;
  description: string;
  philosophy: string;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  social_media: {
    linkedin: string;
    instagram: string;
    facebook: string;
  };
  services: string[];
  projects: Project[];
  designProcess: DesignStep[];
}
