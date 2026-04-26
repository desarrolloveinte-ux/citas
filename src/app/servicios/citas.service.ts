import { Injectable } from '@angular/core';

export interface Cita {
  id: number;
  frase: string;
  autor: string;
}

@Injectable({
  providedIn: 'root',
})
export class CitasService {
  private citas : Cita[] = [{ id: 1, frase: 'Pienso, luego existo.', autor: 'Rene Descartes' },
    { id: 2, frase: 'Solo se que no se nada', autor: 'Socrates' },
    { id: 3, frase: 'La fortuna favores a los audaces.', autor: 'Virgilio' }]

  constructor (){}

  //obtenemos todas las citas
  getCitas(): Cita[] {
    return this.citas;
  }

  //agregamos una cita
  agregarCita(frase: string, autor: string) {
    const nuevaCita: Cita = {
      id: this.citas.length + 1,
      frase: frase,
      autor: autor
    };
    this.citas.push(nuevaCita);
  }

  eliminarCita(id: number) {
    this.citas = this.citas.filter(c => c.id !== id);
  }

}
