export abstract   class Celular{

    private _marca: string;
    private _modelo: string;
    private _capacidade: number; // armazenamento interno
    private _quantidade: number;
    private _preco: number;
  
    constructor(marca: string, modelo: string, capacidade: number, quantidade: number, preco: number) {
        this._marca = marca;
        this._modelo = modelo;
        this. _capacidade = capacidade;
        this._quantidade = quantidade;
        this._preco = preco;


    }

     public get marca(){
        return this._marca;
    }
    
    public set marca(marca: string){
    this._marca = marca;
   }

     public get modelo(){
        return this._modelo;
    }
    
    public set modelo(modelo: string){
    this._modelo = modelo;
   }

   public get capacidade (){
        return this._capacidade ;
   }
  
   public set capacidade (capacidade: number){
    this._capacidade = capacidade
}

public get quantidade (){
    return this._quantidade;
}

public set quantidade (quantidade: number){
   this._quantidade = quantidade
}

public get preco(){
    return this._preco
}

public set preco(preco: number){
    this._preco = preco

}

 adicionarProduto(quantidade: number){
   this._quantidade = this._quantidade + quantidade;
   
}

removerProduto(quantidade: number): boolean{
    if(this._quantidade < quantidade){
        console.log("Não unidades no estoque!");
        return false;

    }

    this._quantidade = this._quantidade - quantidade;
    return true;
}

//atualEstoque(){
  //  console.log(`${this._quantidade}`);



 public visualizar(): void {

        console.log("________________________________________")
        console.log("                                        ")
        console.log("           SmartPhones Store            ")
        console.log("________________________________________")
        console.log(`Há ${this._quantidade} Celulares ${this._modelo} em estoque!`)
  }


}