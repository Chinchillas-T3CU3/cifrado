import { C, J } from '@angular/cdk/keycodes';
import { Component,Input } from '@angular/core';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-bloque-encriptado',
  imports: [MatInputModule],
  templateUrl: './bloque-encriptado.component.html',
  styleUrl: './bloque-encriptado.component.css'
})
export class BloqueEncriptadoComponent {
  //2.0 Variables recibidas
  @Input() metodo!: string;
  @Input() tipoCodigo!: string;
  @Input() caracteres!: string[];
  @Input() texto!: string;
  @Input() modulo!: number;
  textoCifrado: string=''
  //2.1 Detectara cambios para la encriptacion
  ngOnChanges() {
    this.iniciarProceso();
  }
  //2.2 Ver que proceso de encriptacion va ser utilizado
  iniciarProceso(){
    if(this.metodo=='cesar' && this.tipoCodigo=='ascii'){
      this.cifrar_cesar_ascii();
    }
    if(this.metodo=='cesar' && this.tipoCodigo=='abecedario'){
      this.cifrar_cesar_abecedario();
    }
    if(this.metodo=='cesar' && this.tipoCodigo=='otro'){
      this.cifrar_cesar_otro();
    }
    if(this.metodo=='atbash' && this.tipoCodigo=='ascii'){
      this.cifrar_atbash_ascii();
    }
    if(this.metodo=='atbash' && this.tipoCodigo=='abecedario'){
      this.cifrar_atbash_abecedario();
    }
    if(this.metodo=='atbash' && this.tipoCodigo=='otro'){
      this.cifrar_atbash_otro();
    }
    if(this.metodo=='t4' && this.tipoCodigo=='ascii'){
      this.cifrado_t4_ascii();
    }
    if(this.metodo=='t4' && this.tipoCodigo=='abecedario'){
      this.cifrar_t4_abecedario();
    }
    if(this.metodo=='t4' && this.tipoCodigo=='otro'){
      this.cifrar_t4_otro();
    }
  }
  
  //2.3 Proceso cifrado Cesar con lenguaje ascii(unicode)
  cifrar_cesar_ascii(){
    this.textoCifrado=''
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let res_modulo=0;
    let val_char=0;
    for(let j=0;j<i; j++){
      val_char=textoNormal.charCodeAt(j);
      //res_modulo=((val_char-32+this.modulo)%95)+32;
      res_modulo=(val_char+this.modulo+256)%256
      this.textoCifrado+=String.fromCharCode(res_modulo);
    }
  }
  //2.4 Proceso cifrado Cesar con lenguaje Abecedario
  cifrar_cesar_abecedario(){
    let abecedario=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','Ñ','O','P','Q','R',
      'S','T','U','V','W','X','Y','Z'
    ]
    this.textoCifrado=''
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let is_minus=false;
    let charOriginal;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      is_minus = (charOriginal === charOriginal.toLowerCase());
      let charMayus = charOriginal.toUpperCase();
      let index = abecedario.indexOf(charMayus);
      if(index != -1){
        nueva_Pos=(index+this.modulo+abecedario.length)%(abecedario.length);
        charCifrada=abecedario[nueva_Pos];
        if(is_minus){
          charCifrada=charCifrada.toLowerCase();
        }
        this.textoCifrado+=charCifrada;
      }
      else{
        this.textoCifrado+=charOriginal;
      }
    }
  }
  //2.5 Proceso cifrado Cesar con lenguaje dado por el usuario
  cifrar_cesar_otro(){
    this.textoCifrado=''
    let lenguaje=this.caracteres;
    console.log(lenguaje);
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let charOriginal;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      let index = lenguaje.indexOf(charOriginal);
      if(index!=-1){
        nueva_Pos=(index+this.modulo+lenguaje.length)%(lenguaje.length);
        charCifrada=lenguaje[nueva_Pos];
        this.textoCifrado+=charCifrada;
      }
      else{
        this.textoCifrado+=charOriginal;
      }
    }
  }
  //2.6 Proceso cifrado Atbash con lenguaje con lenguaje ascii(unicode)
  cifrar_atbash_ascii(){
    this.textoCifrado=''
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let res_modulo=0;
    let val_char=0;
    for(let j=0;j<i; j++){
      val_char=textoNormal.charCodeAt(j);
      res_modulo=(255-val_char)
      this.textoCifrado+=String.fromCharCode(res_modulo);
    }
  }
  //2.7 Proceso cifrado Atbash con lenguaje Abecedario
  cifrar_atbash_abecedario(){
    let abecedario=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','Ñ','O','P','Q','R',
      'S','T','U','V','W','X','Y','Z'
    ]
    this.textoCifrado=''
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let is_minus=false;
    let charOriginal;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      is_minus = (charOriginal === charOriginal.toLowerCase());
      let charMayus = charOriginal.toUpperCase();
      let index = abecedario.indexOf(charMayus);
      if(index != -1){
        nueva_Pos=(abecedario.length-1-index);
        charCifrada=abecedario[nueva_Pos];
        if(is_minus){
          charCifrada=charCifrada.toLowerCase();
        }
        this.textoCifrado+=charCifrada;
      }
      else{
        this.textoCifrado+=charOriginal;
      }
    }
  }
  //2.8 Proceso cifrado Atbash con lenguaje dado por el usuario
  cifrar_atbash_otro(){
     this.textoCifrado=''
    let lenguaje=this.caracteres;
    console.log(lenguaje);
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let charOriginal;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      let index = lenguaje.indexOf(charOriginal);
      if(index!=-1){
        nueva_Pos=(lenguaje.length-1-index);
        charCifrada=lenguaje[nueva_Pos];
        this.textoCifrado+=charCifrada;
      }
      else{
        this.textoCifrado+=charOriginal;
      }
    }
  }
  //2.9 Proceso cifrado T4 con lenguaje ascii(unicode)
  cifrado_t4_ascii(){
    this.textoCifrado=''
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let res_modulo=0;
    let val_char=0;
    let palabras = this.texto.trim().split(/\s+/);
    let primeraPalabra = palabras[0];
    let desplazamiento = primeraPalabra.length;
    for(let j=0;j<i; j++){
      val_char=textoNormal.charCodeAt(j);
      res_modulo=(val_char+desplazamiento)%256
      this.textoCifrado+=String.fromCharCode(res_modulo);
    }
  }
//2.10 Proceso cifrado T4 con lenguaje Abecedario
  cifrar_t4_abecedario(){
    let abecedario=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','Ñ','O','P','Q','R',
      'S','T','U','V','W','X','Y','Z'
    ]
    this.textoCifrado=''
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let is_minus=false;
    let charOriginal;
    let palabras = this.texto.trim().split(/\s+/);
    let primeraPalabra = palabras[0];
    let desplazamiento = primeraPalabra.length;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      is_minus = (charOriginal === charOriginal.toLowerCase());
      let charMayus = charOriginal.toUpperCase();
      let index = abecedario.indexOf(charMayus);
      if(index != -1){
        nueva_Pos=(index+desplazamiento)%(abecedario.length);
        charCifrada=abecedario[nueva_Pos];
        if(is_minus){
          charCifrada=charCifrada.toLowerCase();
        }
        this.textoCifrado+=charCifrada;
      }
      else{
        this.textoCifrado+=charOriginal;
      }
    }
  }
//2.11 Proceso cifrado T4 con lenguaje dado por el usuario
  cifrar_t4_otro(){
    this.textoCifrado=''
    let lenguaje=this.caracteres;
    console.log(lenguaje);
    let textoNormal=this.texto;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let charOriginal;
    let palabras = this.texto.trim().split(/\s+/);
    let primeraPalabra = palabras[0];
    let desplazamiento = primeraPalabra.length;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      let index = lenguaje.indexOf(charOriginal);
      if(index!=-1){
        nueva_Pos=(index+desplazamiento)%(lenguaje.length);
        charCifrada=lenguaje[nueva_Pos];
        this.textoCifrado+=charCifrada;
      }
      else{
        this.textoCifrado+=charOriginal;
      }
    }
  }
}
