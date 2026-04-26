import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
//import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';
import { Preferences} from '@capacitor/preferences';



@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: true,
  imports: [RouterModule, IonicModule, CommonModule, FormsModule]
})
export class ConfiguracionPage implements OnInit {
  borrarInicio = false;

  //si el valor existe lo tranforma de texto a booleano, sino existe le asigna false.
  async ngOnInit (){
    const { value } = await Preferences.get({ key: 'borrarInicio' });
  this.borrarInicio = value ? JSON.parse(value) : false;
}

//metodo para guardar 
async guardarPreferencia() {
  await Preferences.set({
    key: 'borrarInicio',
    value: JSON.stringify(this.borrarInicio)
  });
  }
  constructor() { }
}
