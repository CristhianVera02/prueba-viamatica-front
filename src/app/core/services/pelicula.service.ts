import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Pelicula {
  idPelicula: number;
  nombre: string;
  duracion: number;
}

@Injectable({ providedIn: 'root' })
export class PeliculaService {

  private apiUrl = 'https://localhost:7102/api/peliculas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(this.apiUrl);
  }

  create(data: Partial<Pelicula>) {
    return this.http.post(this.apiUrl, data);
  }

  update(id: number, data: Partial<Pelicula>) {
    return this.http.patch(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
