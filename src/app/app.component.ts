import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BloqueEncriptadoComponent } from './bloque-encriptado/bloque-encriptado.component';
import {MatButtonModule} from '@angular/material/button';
import { BloqueDesencriptadoComponent } from './bloque-desencriptado/bloque-desencriptado.component';
import { MatCheckbox } from '@angular/material/checkbox';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,MatRadioModule,MatInputModule,MatFormFieldModule
    ,BloqueEncriptadoComponent,MatButtonModule,BloqueDesencriptadoComponent,MatCheckbox
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  //1.0 Inicializacion de variables
  title = 'cifrado';

  opcionSeleccionada: string = 'cesar';

  // César
  modulo: number = 1;
  tipoCodigo: string = 'abecedario';
  caracteres: string = '';
  texto: string = '';
  caracteresArray: string[] = []
  encriptado: boolean=false;
  desencriptado: boolean=false;
  textoEncriptado: string = '';

  //1.1 Primeros pasos para encriptar
  encriptar() {
    // Convertir caracteres a arreglo si aplica
    if (this.tipoCodigo == 'otro') {
      const patron = /^(\s*[^,]\s*,\s*)*\s*[^,]\s*$/;
      const esValido = patron.test(this.caracteres);

      if (!esValido) {
        alert("Error: Debes poner un solo carácter entre cada coma (ejemplo: a,b,c)");
      return;
      }
      this.caracteresArray = [
      ...new Set(
        this.caracteres
          .split(',')
          .map(c => c.trim())
        )
      ];
    }
    this.encriptado=true;
  }

  //1.2 Primeros pasos para desencriptar
  desencriptar() {
    // Convertir caracteres a arreglo si aplica
    if (this.tipoCodigo == 'otro') {
      const patron = /^(\s*[^,]\s*,\s*)*\s*[^,]\s*$/;
      const esValido = patron.test(this.caracteres);

      if (!esValido) {
        alert("Error: Debes poner un solo carácter entre cada coma (ejemplo: a,b,c)");
      return;
      }
      this.caracteresArray = [
      ...new Set(
        this.caracteres
          .split(',')
          .map(c => c.trim())
        )
      ];
    }
    this.desencriptado=true;
  }
  

}

