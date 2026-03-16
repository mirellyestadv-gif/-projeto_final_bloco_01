import { Celular } from "../model/Celular";


export interface CelularRepository {

procurarPorModelo(modelo: string ) : void;
listarTodas(): void;
cadastrar(celular: Celular): void;
atualizar(celular: Celular): void;
deletar(celularModelo: string): void;


adicionarProduto(modelo: string, quantidade: number): void;
removerProduto(modelo: string, quantidade: number): void;


}