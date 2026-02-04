import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PeliculaService } from '../../../../core/services/pelicula.service';
import { SalasService } from '../../../../core/services/salas.service';
import { PeliculaSalaService } from './../../../../core/services/pelicula-sala.service';

@Component({
  selector: 'app-asignaciones-page',
  standalone: false,
  templateUrl: './asignaciones-page.component.html',
  styleUrl: './asignaciones-page.component.css'
})
export class AsignacionesPageComponent implements OnInit {

  form!: FormGroup;
  peliculas: any[] = [];
  salas: any[] = [];

  constructor(
    private fb: FormBuilder,
    private asignacionService: PeliculaSalaService,
    private peliculaService: PeliculaService,
    private salaService: SalasService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      idPelicula: [null, Validators.required],
      idSalaCine: [null, Validators.required],
      fechaPublicacion: [null, Validators.required],
      fechaFin: [null, Validators.required]
    });

    this.cargarDatos();
  }

  cargarDatos() {
  this.peliculaService.getAll().subscribe(r => {
    this.peliculas = r.map((p: any) => ({
      ...p,
      id: Number(p.idPelicula || p.id)
    }));
  });

  this.salaService.getAll().subscribe(r => {
    console.log('Datos de salas:', r);
    this.salas = r.map((s: any) => ({
      ...s,
      id: Number(s.idSalaCine || s.idSala || s.id)
    }));
  });
  }

  asignar() {
  if (this.form.invalid) return;

  const raw = this.form.value;

  const idPelicula = Number(raw.idPelicula);
  const idSalaCine = Number(raw.idSalaCine);

  if (!idPelicula || !idSalaCine) {
    alert('Por favor, selecciona una película y una sala válidas.');
    const raw = this.form.value;
    console.log('Valores del formulario:', raw);
    console.log('Tipo de idPelicula:', typeof raw.idPelicula);
    return;
  }

  const payload = {
    idPelicula: raw.idPelicula,
    idSalaCine: raw.idSalaCine,
    fechaPublicacion: new Date(raw.fechaPublicacion).toISOString(),
    fechaFin: new Date(raw.fechaFin).toISOString()
  };

  console.log('Payload a enviar:', payload);

  this.asignacionService.asignar(payload).subscribe({
    next: () => {
      alert('Película asignada correctamente');
      this.form.reset();
    },
    error: err => {
      console.error('Error del servidor:', err);
      alert('Error en el formato de datos enviado al servidor.');
    }
  });
  }
}
