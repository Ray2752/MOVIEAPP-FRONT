import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-movie',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formMovie.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormMovieComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);
  
  movieForm: FormGroup;
  movieId = signal<number | null>(null);
  isEditMode = signal<boolean>(false);
  
  constructor() {
    this.movieForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(1)]],
      description: ['', [Validators.required]],
      releaseYear: [new Date().getFullYear(), [Validators.required, Validators.min(1888)]],
      director: ['', [Validators.required]],
      rating: [1, [Validators.required, Validators.min(0), Validators.max(10)]],
      genre: ['', [Validators.required]],
      poster: ['']
    });
  }
  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.movieId.set(+id);
      this.isEditMode.set(true);
      this.loadMovie(+id);
    }
  }
  
  loadMovie(id: number): void {
    this.movieService.getMovie(id).subscribe({
      next: (movie) => {
        this.movieForm.patchValue({
          title: movie.title,
          description: movie.description,
          releaseYear: movie.releaseYear,
          director: movie.director,
          rating: movie.rating,
          genre: movie.genre,
          poster: movie.poster
        });
      },
      error: (error) => {
        const message = error?.message || 'Error al cargar la película';
        console.error('Error al cargar película:', error);
        Swal.fire(message);
        this.cancelar();
      }
    });
  }
  
  guardar(): void {
    if (this.movieForm.valid) {
      const movie: Movie = this.movieForm.value;
      
      if (this.isEditMode() && this.movieId()) {
        this.movieService.updateMovie(this.movieId()!, movie).subscribe({
          next: () => {
            Swal.fire('Película actualizada exitosamente');
            this.router.navigate(['/table-movies']);
          },
          error: (error) => {
            const message = error?.message || 'Error al actualizar la película';
            console.error('Error al actualizar película:', error);
            Swal.fire(message);
          }
        });
      } else {
        this.movieService.createMovie(movie).subscribe({
          next: () => {
            Swal.fire('Película creada exitosamente');
            this.router.navigate(['/table-movies']);
          },
          error: (error) => {
            const message = error?.message || 'Error al crear la película';
            console.error('Error al crear película:', error);
            Swal.fire(message);
          }
        });
      }
    } else {
      Swal.fire('Por favor completa todos los campos requeridos');
    }
  }
  
  cancelar(): void {
    this.router.navigate(['/table-movies']);
  }
}
