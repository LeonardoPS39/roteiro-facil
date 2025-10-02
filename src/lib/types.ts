// Types derived from the provided OpenAPI description

export type UserCreate = {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  age: number;
};

export type UserLogin = {
  email: string;
  password: string;
};

export type AuthResponse = {
  access_token: string;
};

export type UserUpdate = {
  first_name?: string | null;
  last_name?: string | null;
  age?: number | null;
};

export type ValidationError = {
  loc?: (string | number)[];
  msg: string;
  type?: string;
};

export type HTTPValidationError = {
  detail?: ValidationError[];
};

export type RoadmapItem = {
  topic: string;
  description: string;
  subtopics: string[];
};

export type RoadmapRequest = {
  theme: string;
};

export type RoadmapResponse = {
  roadmap: RoadmapItem[];
};

export type SaveRoadmapRequest = {
  topic_title: string;
  plan_content: RoadmapResponse;
};

export type RoadmapSaved = {
  id: string;
  topic_title: string;
  created_at?: string;
};
