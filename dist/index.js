"use strict";
//class GYM{
//    peso:number;
//    estatura:number;
//    constructor(peso:number, estatura:number){
//        this.peso=peso;
//        this.estatura=estatura;
//    }
//
//    public IMC(): void{
//        let estado;
//        let imc= (this.peso/(this.estatura*this.estatura));
//      
//
//        if (imc>18.5){
//            estado="Bajo peso";
//         }else if(imc>=18.5 && imc <=24.9){
//          estado="Normal";
//         }else if(imc>=25 && imc<=29.9){
//            estado="Sobre peso";
//         }else if(imc>=30){
//            estado="Obesidad";
//         }
//  console.log("El IMC es de:" +imc.toFixed(2)+ " y su estado es: "+estado);
//         }
//    
//        
//   
//}
//let cliente = new GYM(105,1.76)
//cliente.IMC();
Object.defineProperty(exports, "__esModule", { value: true });
//class coversor{
//    temperatura: number;
//    constructor(temperatura:number){
//        this.temperatura=temperatura;
//       
//    }
//    public FC():void{
//        let resultado = (this.temperatura - 32) / 1.8;
//        console.log("El resultado de " + this.temperatura + "°F a Celsius es: " + resultado.toFixed(2) + "°C");
//
//    }
//    public CF():void{
//        let resultado = (this.temperatura* 9/5) + 32;
//        console.log("El resultado de " + this.temperatura + "°C a Fahrenheit es: " + resultado.toFixed(2) + "°F");
//    
//        
//
//    }
//    public KF():void{
//        let resultado = (this.temperatura-273.15) * 9/5 + 32;
//        console.log("El resultado de " + this.temperatura + "K a Fahrenheit es: " + resultado.toFixed(2) + "°F");
//
//    }
//
//    public KC():void{
//        let resultado = this.temperatura - 273.15;
//        console.log("El resultado de " + this.temperatura + "K a Celsius es: " + resultado.toFixed(2) + "°C");
//    }
//}
//
//
//
//let escala =new coversor(33);
//escala.FC();
//escala.CF();
//escala.KF();
//escala.KC();
class instituto {
    constructor(nombre, falta) {
        this.nombre = nombre;
        this.falta = falta;
    }
    seleccion() {
        if (this.falta == 1) {
            console.log("Estudiante: " + this.nombre + " Tiene falta por: Llegada tardía, Total a pagar: $1");
        }
        if (this.falta == 2) {
            console.log("Estudiante: " + this.nombre + "  Tiene falta por: Caminar por los pasillos, Total a pagar: $3");
        }
        if (this.falta == 3) {
            console.log("Estudiante: " + this.nombre + " Tiene falta por: No andar vestimenta apropiada, Total a pagar: $5");
        }
        if (this.falta == 4) {
            console.log("Estudiante: " + this.nombre + " Tiene falta por: No hacer uso adecuado de instalaciones, Total a pagar: $10");
        }
    }
}
let alumno = new instituto("Rafael Escobar", 3);
alumno.seleccion();
//# sourceMappingURL=index.js.map