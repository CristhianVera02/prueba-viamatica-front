import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Salas {
  idSala: number;
  nombre: string;
  estado: boolean;
}

@Injectable({ providedIn: 'root' })
export class SalasService {

  private apiUrl = 'https://localhost:7102/api/salas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Salas[]> {
    return this.http.get<Salas[]>(this.apiUrl);
  }

  create(data: Partial<Salas>) {
    return this.http.post(this.apiUrl, data);
  }

  update(id: number, data: Partial<Salas>) {
    return this.http.patch(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
