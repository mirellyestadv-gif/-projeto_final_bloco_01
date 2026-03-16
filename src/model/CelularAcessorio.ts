import { Celular } from "./Celular";

export class CelularAcessorio extends Celular{

    private _temCaneta: boolean;

 constructor(marca: string, modelo: string, capacidade: number, quantidade: number, preco: number, temCaneta: boolean) {
   super(marca, modelo, capacidade, quantidade, preco,)
   this._temCaneta = temCaneta;

     }
 public get temCaneta(){
     return this._temCaneta;
  }

public set temCaneta(temCaneta: boolean){
    this._temCaneta = temCaneta;
  }


   public visualizar(): void {
        super.visualizar(); 
    console.log(`\nCelula acompanha caneta touch:  ${this._temCaneta}`);
    }

}