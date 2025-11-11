export interface Movie {
  id?: number;
  title: string;
  description: string;
  releaseYear: number;
  director: string;
  rating: number | string; 
  genre: string;
  poster?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
