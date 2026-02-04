import { Component, OnInit } from '@angular/core';
import { Pelicula, PeliculaService } from '../../../../core/services/pelicula.service';

@Component({
  selector: 'app-peliculas-page',
  standalone: false,
  templateUrl: './peliculas-page.component.html',
  styleUrl: './peliculas-page.component.css'
})
export class PeliculasPageComponent implements OnInit {

  peliculas: Pelicula[] = [];
  pelicula: Partial<Pelicula> = {};

  constructor(private service: PeliculaService) {}

  ngOnInit() {
    this.load();
  }

  load() {
  this.service.getAll().subscribe(data => {
    this.peliculas = data;
  });
}

  save() {
    if (this.pelicula.idPelicula) {
      this.service.update(this.pelicula.idPelicula, this.pelicula)
        .subscribe(() => this.load());
    } else {
      this.service.create(this.pelicula)
        .subscribe(() => this.load());
    }
    this.pelicula = {};
  }

  edit(p: Pelicula) {
    this.pelicula = { ...p };
  }

  delete(id: number) {
  console.log('ID a eliminar:', id);

  this.service.delete(id).subscribe({
    next: () => {
      console.log('Eliminación exitosa');
      this.load();
    },
    error: (err) => {
      console.error('Error al intentar eliminar:', err);
    }
  });
}
}
