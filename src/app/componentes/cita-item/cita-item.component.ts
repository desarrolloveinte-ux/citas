import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Cita } from '../../servicios/citas.service';

@Component({
  selector: 'app-cita-item',
  templateUrl: './cita-item.component.html',
  standalone: true,
  imports: [IonicModule]
})
export class CitaItemComponent {
  //padre nos envía la cita que debemos mostrar
  @Input() cita!: Cita;

  //avisamos al padre cuando alguien haga clic en eliminar
  @Output() eliminar = new EventEmitter<number>();

  //función para avisar al padre
  borrar() {
    this.eliminar.emit(this.cita.id);
  }
}
