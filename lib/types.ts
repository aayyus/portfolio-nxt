export type ImageAlign = "top" | "center" | "bottom" | "left" | "right";

export type Project = {
  id: string;
  title: string;
  tag: string;
  tech: string[];
  link: string;
  cover: string;
  /** object-position for the cover image; defaults to "top" when absent. */
  align?: ImageAlign;
};

export type Skill = {
  id: string;
  text: string;
  description: string;
  icon: string;
};

export type Guide = {
  id: string;
  /** Address of the page: /guides/<slug> */
  slug: string;
  title: string;
  /** One or two sentences, shown in search results and on the guides list. */
  description: string;
  /** Markdown */
  body: string;
  /** Drafts are only visible in the admin panel. */
  published: boolean;
  /** ISO date (YYYY-MM-DD) first published or created */
  date: string;
  updated?: string;
};
