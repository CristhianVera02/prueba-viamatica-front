import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface AsignacionPeliculaSala {
  idPelicula: number;
  idSalaCine: number;
  fechaPublicacion: string;
  fechaFin: string;
}

@Injectable({
  providedIn: 'root'
})

export class PeliculaSalaService {

  private apiUrl = 'https://localhost:7102/api/pelicula-sala';

  constructor(private http: HttpClient) {}

  asignar(data: any) {
    return this.http.post(`${this.apiUrl}/asignar`, data);
  }
}
