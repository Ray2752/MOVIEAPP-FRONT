import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { Movie } from '../models/movie.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/movie`; 
  private handleError(error: any) {
    // Extrae mensaje enviado por el backend o usa un mensaje genérico
    const msg = error?.error?.message || error?.message || 'Error del servidor';
    console.error('API error:', error);
    return throwError(() => new Error(msg));
  }

  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.apiUrl).pipe(
      tap(movies => console.log(movies)),
      catchError((err) => this.handleError(err))
    );
  }

  getMovie(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/${id}`).pipe(
      tap(movie => console.log(movie)),
      catchError((err) => this.handleError(err))
    );
  }

  createMovie(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(this.apiUrl, movie).pipe(
      tap(newMovie => console.log(newMovie)),
      catchError((err) => this.handleError(err))
    );
  }

  updateMovie(id: number, movie: Movie): Observable<Movie> {
    return this.http.put<Movie>(`${this.apiUrl}/${id}`, movie).pipe(
      tap(updatedMovie => console.log(updatedMovie)),
      catchError((err) => this.handleError(err))
    );
  }

  deleteMovie(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => console.log('Pelicula eliminada')),
      catchError((err) => this.handleError(err))
    );
  }
}
