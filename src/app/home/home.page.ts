import { Component, OnInit } from '@angular/core';
//import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';//problema con el boton gestionar citas 
import { CitasService, Cita } from '../servicios/citas.service';
import { Preferences} from '@capacitor/preferences';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [RouterModule, IonicModule, CommonModule],
})
export class HomePage implements OnInit {
  citaAleatoria?: Cita; // guardamos la cita que mostraremos

  constructor(private citasService: CitasService) {}

  //
  async ngOnInit() {
    const resultado = await Preferences.get({ key: 'borrarInicio' });
    const borrar = JSON.parse(resultado.value || 'false');

    //condicional directo
    if (borrar) {
      this.citaAleatoria = undefined; //
    } else {
    this.cargarCitaAleatoria();
    }
  }

  cargarCitaAleatoria() {
    const todasLasCitas = this.citasService.getCitas();
    const indice = Math.floor(Math.random() * todasLasCitas.length);
    this.citaAleatoria = todasLasCitas[indice];
  }
}
