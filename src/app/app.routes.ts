import { Routes } from '@angular/router';
import { TableMoviesComponent } from './pages/tableMovies/tableMovies.component';
import { FormMovieComponent } from './pages/formMovie/formMovie.component';
import { MoviesComponent } from './pages/movies/movies.component';

export const routes: Routes = [
    {
        path:'table-movies',
        component: TableMoviesComponent
    },
    {
        path:'movies',
        component:MoviesComponent
    },
    {
        path:'add-movie',
        component:FormMovieComponent
    },
    {
        path:'edit-movie/:id',
        component:FormMovieComponent
    },
    {
        path:'',
        redirectTo:'table-movies',
        pathMatch:'full'
    },
    {
        path:'**',
        redirectTo:'table-movies'
    }
];
