import { Component, OnInit } from '@angular/core';
import { Salas, SalasService } from '../../../../core/services/salas.service';

@Component({
  selector: 'app-salacine-page',
  standalone: false,
  templateUrl: './salacine-page.component.html',
  styleUrl: './salacine-page.component.css'
})
export class SalacinePageComponent implements OnInit {

  salas: Salas[] = [];
  sala: Partial<Salas> = { estado: true };

  constructor(private service: SalasService) {}

  ngOnInit() {
    this.load();
  }

  load() {
  this.service.getAll().subscribe(data => {
    this.salas = data;
  });
}

  save() {
    if (this.sala.idSala) {
      this.service.update(this.sala.idSala, this.sala)
        .subscribe(() => {
          this.load();
          this.sala = { estado: true };
        });
    } else {
      this.service.create(this.sala)
        .subscribe(() => {
          this.load();
          this.sala = { estado: true };
        });
    }
  }

  edit(p: Salas) {
    this.sala = { ...p };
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
