import readlinesync = require("readline-sync");
import { Celular } from "../model/Celular";
import { CelularRepository } from "../repository/CelularRepository";

export class CelularController implements CelularRepository {

   private listaCelular: Array<Celular> = new Array<Celular>();
   numero: number = 0;

   public procurarPorModelo(modelo: string): void {
        let buscarCelular = this.buscarNoArray(modelo);

        if (buscarCelular != null){
            buscarCelular.visualizar();
        } else {
            console.log(`\nO modelo: ${modelo} nao foi encontrado!`);
        }
    }

    public listarTodas(): void {
        for (let celular of this.listaCelular){
           celular.visualizar(); 
        }
    }

    public cadastrar(celular: Celular): void {
        this.listaCelular.push(celular);
        console.log(`\nO Produto ${celular.modelo} foi cadastrado!`);
    }

    public atualizar(celular: Celular): void {
        let buscarCelular = this.buscarNoArray(celular.modelo);

        if (buscarCelular != null){
            this.listaCelular[this.listaCelular.indexOf(buscarCelular)] = celular;
            console.log(`O modelo ${celular.modelo} foi atualizado com sucesso`);
        } else {
            console.log(`O modelo ${celular.modelo} nao foi encontrado`);
        }
    }

    public deletar(celularModelo: string): void {
        let buscarCelular = this.buscarNoArray(celularModelo);

        if (buscarCelular != null){
            this.listaCelular.splice(this.listaCelular.indexOf(buscarCelular), 1);
            console.log(`O celular modelo ${buscarCelular.modelo} foi apagado`);
        } else {
            console.log("O produto não foi encontrado");
        }
    }

    public adicionarProduto(modelo: string, quantidade: number): void {
        let celular = this.buscarNoArray(modelo);
        if (celular) {
            celular.adicionarProduto(quantidade);
            console.log(`${quantidade} unidades adicionadas ao modelo ${modelo}`);
        } else {
            console.log(`Celular modelo ${modelo} não encontrado`);
        }
    }

    public removerProduto(modelo: string, quantidade: number): void {
        let celular = this.buscarNoArray(modelo);
        if (celular) {
            celular.removerProduto(quantidade);
            console.log(`${quantidade} unidades removidas do modelo ${modelo}`);
        } else {
            console.log(`Celular modelo ${modelo} não encontrado`);
        }
    }

    public gerarProduto(): string {
        return `PROD-${++this.numero}`;
    }

    public buscarNoArray(modelo: string): Celular | null {
        for (let celular of this.listaCelular){
            if (celular.modelo === modelo)
                return celular;
        }
        return null;
    }
}