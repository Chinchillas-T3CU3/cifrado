import { Component,Input } from '@angular/core';
import { MatInputModule } from '@angular/material/input';


@Component({
  selector: 'app-bloque-desencriptado',
  imports: [MatInputModule],
  templateUrl: './bloque-desencriptado.component.html',
  styleUrl: './bloque-desencriptado.component.css'
})
export class BloqueDesencriptadoComponent {
  //3.0 Variables recibidas
  @Input() metodo!: string;
  @Input() tipoCodigo!: string;
  @Input() caracteres!: string[];
  @Input() textoEncriptado!: string;
  @Input() modulo!: number;
  textoDescifrado: string=''
  //3.1 Detectara cambios para la encriptacion
  ngOnChanges() {
    this.iniciarProceso();
  }
//3.2 Ver que proceso de desencriptacion va ser utilizado
  iniciarProceso(){
    if(this.metodo=='cesar' && this.tipoCodigo=='ascii'){
      this.descifrar_cesar_ascii();
    }
    if(this.metodo=='cesar' && this.tipoCodigo=='abecedario'){
      this.descifrar_cesar_abecedario();
    }
    if(this.metodo=='cesar' && this.tipoCodigo=='otro'){
      this.descifrar_cesar_otro();
    }
    if(this.metodo=='atbash' && this.tipoCodigo=='ascii'){
      this.descifrar_atbash_ascii();
    }
    if(this.metodo=='atbash' && this.tipoCodigo=='abecedario'){
      this.descifrar_atbash_abecedario();
    }
    if(this.metodo=='atbash' && this.tipoCodigo=='otro'){
      this.descifrar_atbash_otro();
    }
    if(this.metodo=='t4' && this.tipoCodigo=='ascii'){
      this.descifrado_t4_ascii();
    }
    if(this.metodo=='t4' && this.tipoCodigo=='abecedario'){
      this.descifrar_t4_abecedario();
    }
    if(this.metodo=='t4' && this.tipoCodigo=='otro'){
      this.descifrar_t4_otro();
    }
  }
  
//3.3 Proceso descifrado Cesar con lenguaje ascii(unicode)
  descifrar_cesar_ascii(){
    this.textoDescifrado=''
    let textoNormal=this.textoEncriptado;
    let i=textoNormal.length;
    let res_modulo=0;
    let val_char=0;
    for(let j=0;j<i; j++){
      val_char=textoNormal.charCodeAt(j);
      res_modulo=(val_char - this.modulo + 256)%256
      this.textoDescifrado+=String.fromCharCode(res_modulo);
    }
  }
 //3.4 Proceso descifrado Cesar con lenguaje Abecedario
  descifrar_cesar_abecedario(){
    let abecedario=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','Ñ','O','P','Q','R',
      'S','T','U','V','W','X','Y','Z'
    ]
    this.textoDescifrado=''
    let textoNormal=this.textoEncriptado;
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
        nueva_Pos=(index-this.modulo+abecedario.length)%(abecedario.length);
        charCifrada=abecedario[nueva_Pos];
        if(is_minus){
          charCifrada=charCifrada.toLowerCase();
        }
        this.textoDescifrado+=charCifrada;
      }
      else{
        this.textoDescifrado+=charOriginal;
      }
    }
  }
//3.5 Proceso descifrado Cesar con lenguaje dado por el usuario
  descifrar_cesar_otro(){
    this.textoDescifrado=''
    let lenguaje=this.caracteres;
    console.log(lenguaje);
    let textoNormal=this.textoEncriptado;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let charOriginal;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      let index = lenguaje.indexOf(charOriginal);
      if(index!=-1){
        nueva_Pos=(index-this.modulo+lenguaje.length)%(lenguaje.length);
        charCifrada=lenguaje[nueva_Pos];
        this.textoDescifrado+=charCifrada;
      }
      else{
        this.textoDescifrado+=charOriginal;
      }
    }
  }
//3.6 Proceso descifrado Atbash con lenguaje con lenguaje ascii(unicode)
  descifrar_atbash_ascii(){
    this.textoDescifrado=''
    let textoNormal=this.textoEncriptado;
    let i=textoNormal.length;
    let res_modulo=0;
    let val_char=0;
    for(let j=0;j<i; j++){
      val_char=textoNormal.charCodeAt(j);
      res_modulo=(255-val_char)
      this.textoDescifrado+=String.fromCharCode(res_modulo);
    }
  }
//3.7 Proceso descifrado Atbash con lenguaje Abecedario
  descifrar_atbash_abecedario(){
    let abecedario=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','Ñ','O','P','Q','R',
      'S','T','U','V','W','X','Y','Z'
    ]
    this.textoDescifrado=''
    let textoNormal=this.textoEncriptado;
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
        this.textoDescifrado+=charCifrada;
      }
      else{
        this.textoDescifrado+=charOriginal;
      }
    }
  }
  //3.8 Proceso descifrado Atbash con lenguaje dado por el usuario
  descifrar_atbash_otro(){
    this.textoDescifrado=''
    let lenguaje=this.caracteres;
    console.log(lenguaje);
    let textoNormal=this.textoEncriptado;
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
        this.textoDescifrado+=charCifrada;
      }
      else{
        this.textoDescifrado+=charOriginal;
      }
    }
  }
  //3.9 Proceso descifrado T4 con lenguaje ascii(unicode)
  descifrado_t4_ascii(){
    this.textoDescifrado=''
    let textoNormal=this.textoEncriptado;
    let i=textoNormal.length;
    let res_modulo=0;
    let val_char=0;
    let longitudK=0;
    for (let k = 0; k < 256; k++) {
      let intento = '';
      for (let j = 0; j < this.textoEncriptado.length; j++) {
        let val = this.textoEncriptado.charCodeAt(j);
        intento += String.fromCharCode((val - k + 256) % 256);
      }
      console.log("Clave", k, ":", intento);
      let palabras = intento.trim().split(/\s+/);
      let primeraPalabra = palabras[0];
      longitudK=primeraPalabra.length
      let char_espacio=intento[longitudK];
      if(char_espacio===' ' && longitudK==k){
        //alert("Modulo correcto encontrado"+ " "+longitudK+ " "+ intento );
        this.textoDescifrado=intento;
        break; 
      }
    }
    
  }
//3.10 Proceso descifrado T4 con lenguaje Abecedario
  descifrar_t4_abecedario(){
    let abecedario=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','Ñ','O','P','Q','R',
      'S','T','U','V','W','X','Y','Z'
    ]
    this.textoDescifrado=''
    let textoNormal=this.textoEncriptado;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let is_minus=false;
    let charOriginal;
    let palabras = this.textoEncriptado.trim().split(/\s+/);
    let primeraPalabra = palabras[0];
    let desplazamiento = primeraPalabra.length;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      is_minus = (charOriginal === charOriginal.toLowerCase());
      let charMayus = charOriginal.toUpperCase();
      let index = abecedario.indexOf(charMayus);
      if(index != -1){
        nueva_Pos=(index-desplazamiento+abecedario.length)%(abecedario.length);
        charCifrada=abecedario[nueva_Pos];
        if(is_minus){
          charCifrada=charCifrada.toLowerCase();
        }
        this.textoDescifrado+=charCifrada;
      }
      else{
        this.textoDescifrado+=charOriginal;
      }
    }
    
  }
//3.11 Proceso descifrado T4 con lenguaje dado por el usuario
  descifrar_t4_otro(){
    this.textoDescifrado=''
    let lenguaje=this.caracteres;
    console.log(lenguaje);
    let textoNormal=this.textoEncriptado;
    let i=textoNormal.length;
    let nueva_Pos=0;
    let charCifrada;
    let charOriginal;
    let palabras = this.textoEncriptado.trim().split(/\s+/);
    let primeraPalabra = palabras[0];
    let desplazamiento = primeraPalabra.length;
    for(let j=0;j<i; j++){
      charOriginal=textoNormal[j]
      let index = lenguaje.indexOf(charOriginal);
      if(index!=-1){
        nueva_Pos=(index-desplazamiento+lenguaje.length)%(lenguaje.length);
        charCifrada=lenguaje[nueva_Pos];
        this.textoDescifrado+=charCifrada;
      }
      else{
        this.textoDescifrado+=charOriginal;
      }
    }
  }
}
