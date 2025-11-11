import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-table-movies',
  imports: [CommonModule],
  templateUrl: './tableMovies.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableMoviesComponent implements OnInit {
  private router = inject(Router);
  private movieService = inject(MovieService);
  
  movies = signal<Movie[]>([]);
  
  ngOnInit(): void {
    this.loadMovies();
  }
  
  loadMovies(): void {
    this.movieService.getMovies().subscribe({
      next: (movies) => {
        console.log(movies);
        this.movies.set(movies);
      },
      error: (error) => {
        const message = error?.message || 'Error al cargar peliculas';
        console.error('Error al cargar peliculas:', error);
        Swal.fire(message);
      }
    });
  }
  
  agregarPelicula(): void {
    this.router.navigate(['/add-movie']);
  }
  
  editarPelicula(id: number): void {
    this.router.navigate(['/edit-movie', id]);
  }
  
  eliminarPelicula(id: number): void {
    Swal.fire({
      text: '¿Estás seguro de eliminar esta película?',
      showCancelButton: true,
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.movieService.deleteMovie(id).subscribe({
          next: () => {
            Swal.fire('Película eliminada exitosamente');
            this.loadMovies();
          },
          error: (error) => {
            const message = error?.message || 'Error al eliminar pelicula';
            console.error('Error al eliminar película:', error);
            Swal.fire(message);
          }
        });
      }
    });
  }
}
