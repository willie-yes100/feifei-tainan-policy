export type PolicyStat = {
  value: string;
  label: string;
  note?: string;
};

export type PolicyAction = {
  title: string;
  description: string;
};

export type VideoChapter = {
  time: number;
  label: string;
};

export type Policy = {
  id: string;
  slug: string;
  episode: string;
  title: string;
  shortTitle: string;
  englishTitle: string;
  hook: string;
  headline: string;
  description: string;
  stats: PolicyStat[];
  actions: PolicyAction[];
  locations: string[];
  relatedPolicies: string[];
  videoUrl: string | null;
  posterUrl: string | null;
  subtitleUrl: string | null;
  sources: string[];
  updatedAt: string;
  themeColor: string;
  accentColor: string;
  chapters: VideoChapter[];
  contentStatus: "published" | "preview";
};

export type MapLocation = {
  id: string;
  name: string;
  region: string;
  description: string;
  policyIds: string[];
  x: number;
  y: number;
};

export type PolicySource = {
  id: string;
  title: string;
  description: string;
  status: "public" | "internal" | "pending";
  url: string | null;
};
