export interface Hero {
    id: number;
    badge: string;
    headline: string;
    subheadline: string;
    cta_text: string;
    cta_link: string;
    image_url: string;
}

export interface About {
    id: number;
    description: string;
    expertises: { id: number; name: string }[];
    tools: { id: number; name: string }[];
}

export interface Experience {
    id: number;
    position: string;
    company_name: string;
    location: string;
    start_year: string;
    end_year: string;
    is_current: number;
    description: string;
}

export interface Project {
    id: number;
    title: string;
    slug: string;
    category: string;
    year: string;
    thumbnail: string;
    description: string;
}

export interface Video {
    id: number;
    title: string;
    video_url: string;
    thumbnail_url: string | null;
}

export interface Contact {
    id: number;
    email: string;
}

export interface SocialLink {
    id: number;
    platform: string;
    url: string;
}