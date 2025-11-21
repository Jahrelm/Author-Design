import { Project, SkillData } from './types';

import profileImage from './assets/racquel-profile.jpg';

// Placeholder image - User should replace with actual photo
export const PROFILE_IMAGE_URL = profileImage;

export const NAME = "Racquel Garwood";
export const JOB_TITLE = "Author & HR/L&D Professional";
export const TAGLINE = "Inspiring growth through stories and learning.";

export const CONTACT_INFO = {
  email: "racquelgarwood@yahoo.com",
  phone: "876-562-0261"
};

export const BIO_PARAGRAPHS = [
  "Racquel Garwood is a dedicated Author and Human Resources/Learning & Development professional with a passion for nurturing potential in both children and adults.",
  "With a unique blend of corporate expertise and creative storytelling, Racquel creates resources that educate, inspire, and entertain. Her work spans from professional development to engaging children's literature.",
  "She is the creator of the 'Let’s Learn and Grow' workbook series and the delightful picture book 'Make Another Pie'."
];

export const BOOKS = [
  {
    id: 1,
    title: "Make Another Pie",
    category: "Picture Book",
    description: "A delightful picture book that warms the heart and sparks imagination. Perfect for storytime.",
    image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=800&auto=format&fit=crop",
    amazonLink: "#"
  },
  {
    id: 2,
    title: "Let’s Learn and Grow",
    category: "Workbook Series",
    description: "An engaging workbook series designed to help children develop essential skills through fun activities.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
    amazonLink: "#"
  }
];

// Keeping types for compatibility, but we might not use them all
export const SKILLS_DATA: SkillData[] = [];
export const PROJECTS: Project[] = [];