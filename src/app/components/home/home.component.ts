import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Movie } from '../../interfaces/movie.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  movies: Movie[] = [
    {
      id: 1,
      title: 'Inception',
      posterUrl:
        'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
      genre: ['Sci-Fi', 'Action'],
      duration: '2h 28min',
      rating: 8.8,
      showTimes: ['10:00 AM', '1:30 PM', '4:45 PM', '8:00 PM'],
    },
    {
      id: 2,
      title: 'The Dark Knight',
      posterUrl:
        'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      genre: ['Action', 'Crime', 'Drama'],
      duration: '2h 32min',
      rating: 9.0,
      showTimes: ['11:15 AM', '2:45 PM', '6:15 PM', '9:30 PM'],
    },
    {
      id: 3,
      title: 'Interstellar',
      posterUrl:
        'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      genre: ['Sci-Fi', 'Drama', 'Adventure'],
      duration: '2h 49min',
      rating: 8.6,
      showTimes: ['10:30 AM', '2:00 PM', '5:30 PM', '9:00 PM'],
    },
  ];
}
