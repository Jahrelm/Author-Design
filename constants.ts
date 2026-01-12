import { Project, SkillData } from './types';

import profileImage from './assets/racquel-profile.jpg'; // You might want to replace this image file or import separately if needed, for now we keep the import but it will be a placeholder in usage

// Placeholder image - User should replace with actual photo
export const PROFILE_IMAGE_URL = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop";

export const NAME = "Alex Morgan";
export const JOB_TITLE = "Creative Director & Strategy Consultant";
export const TAGLINE = "Designing the future through innovation and strategic storytelling.";

export const CONTACT_INFO = {
  email: "hello@alexmorgan.com",
  phone: "555-012-3456"
};

export const BIO_PARAGRAPHS = [
  "Alex Morgan is a visionary Creative Director and Strategy Consultant dedicated to transforming complex ideas into compelling visual narratives.",
  "With over a decade of experience in digital transformation and brand strategy, Alex collaborates with forward-thinking organizations to build resilient, human-centric identities.",
  "Alex is also the author of 'Design for Tomorrow' and a regular speaker at global innovation summits, championing the intersection of technology and empathy."
];

export const FEATURED_BOOKS = [
  {
    id: 1,
    title: "Design for Tomorrow",
    category: "Non-Fiction",
    description: "A comprehensive guide to navigating the future of design in a rapidly evolving digital landscape. Essential reading for modern creatives.",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop",
    amazonLink: "#"
  },
  {
    id: 2,
    title: "The Creative Mindset",
    category: "Workbook",
    description: "Unlock your full creative potential with this hands-on workbook full of exercises, prompts, and strategies for breakthrough thinking.",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
    amazonLink: "#"
  }
];

export const ARCHIVE_BOOKS = [
  {
    id: 3,
    title: "Future Narratives",
    category: "Anthology",
    description: "A curated collection of essays and stories exploring the potential futures of human society, technology, and culture.",
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop",
    amazonLink: "#"
  },
  {
    id: 4,
    title: "Digital Renaissance",
    category: "Design History",
    description: "Tracing the evolution of digital art and design from the early internet era to the metaverse.",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop",
    amazonLink: "#"
  },
  {
    id: 5,
    title: "Empathy in Tech",
    category: "Philosophy",
    description: "Why human connection matters more than ever in an age of artificial intelligence and automation.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=800&auto=format&fit=crop",
    amazonLink: "#"
  }
];

// For backward compatibility if needed, though we should update usages
export const BOOKS = ARCHIVE_BOOKS;

// Keeping types for compatibility, but we might not use them all
export const SKILLS_DATA: SkillData[] = [];
export const PROJECTS: Project[] = [];