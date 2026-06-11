export interface User {
  name: string;
  surname?: string;
  pets: string[];
  colors: string[];
}

export interface SignResponse {
  index: number;
  message: string;
}

export interface CheckResponse {
  exists: boolean;
  index: number | null;
}

export interface CreateResponse {
  user: User;
  message: string;
}

export interface ApiError {
  error: string;
}