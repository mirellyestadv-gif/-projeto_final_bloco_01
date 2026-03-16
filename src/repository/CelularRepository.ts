import { Celular } from "../model/Celular";


export interface CelularRepository {

procurarPorModelo(modelo: string ) : void;
listarTodas(): void;
cadastrar(conta: Celular): void;
atualizar(conta: Celular): void;
deletar(numero: number): void;


adicionarProduto(numero: number, valor: number): void;
removerProduto(numero: number, valor: number): void;


}