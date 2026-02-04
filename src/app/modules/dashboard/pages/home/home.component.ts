import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../../../core/services/dashboard.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone: false,
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  totalSalas = 0;
  salasDisponibles = 0;
  totalPeliculas = 0;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getResumen().subscribe({
      next: data => {
        this.totalSalas = data.totalSalas;
        this.salasDisponibles = data.salasDisponibles;
        this.totalPeliculas = data.totalPeliculas;
      },
      error: err => {
        console.error('Error cargando dashboard', err);
      }
    });
  }
}
