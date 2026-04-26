import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para el formulario
import { CitasService, Cita } from '../../servicios/citas.service';
import { RouterModule } from '@angular/router';
import { CitaItemComponent } from '../../componentes/cita-item/cita-item.component';

@Component({
  selector: 'app-gestion',
  templateUrl: './gestion.page.html',
  standalone: true,
  imports: [RouterModule, IonicModule, CommonModule, FormsModule, CitaItemComponent]
})
export class GestionPage implements OnInit {
  citas: Cita[] = [];
  
  // Objeto para los inputs del formulario
  nuevaCita = { frase: '', autor: '' };

  constructor(private citasService: CitasService) {}

  ngOnInit() {
    this.cargarCitas();
  }

  cargarCitas() {
    this.citas = this.citasService.getCitas();
  }

  agregarCita() {
    // Validaciones solicitadas para frase y autor
    if (this.nuevaCita.frase.length >= 5 && this.nuevaCita.autor.length >= 2) {
      this.citasService.agregarCita(this.nuevaCita.frase, this.nuevaCita.autor);
      this.nuevaCita = { frase: '', autor: '' }; // Limpiar formulario
      this.cargarCitas(); // Refrescar lista
    } else {
      alert("Error: La frase debe tener al menos 5 caracteres y el autor al menos 2.");
    }
  }

  eliminarCita(id: number) {
    this.citasService.eliminarCita(id);
    this.cargarCitas(); // Refrescar lista
  }
}


