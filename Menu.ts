import readlinesync = require ("readline-sync");
import { Celular } from "./src/model/Celular";
import { CelularAcessorio } from "./src/model/CelularAcessorio";
import { CelularController } from "./src/controller/CelularController";

export function main() {

    let opcao: number;

    const celulares: CelularController = new CelularController();

   

    while (true) {

        try{

        console.log("_____________________________________________________");
        console.log("                                                     ");
        console.log("               SmartPhones Store                     ");
        console.log("                                                     ");
        console.log("_____________________________________________________");
        console.log("                                                     ");
        console.log("            1 - Cadastrar novo Celular               ");
        console.log("            2 - Listar todos os Celulares            ");
        console.log("            3 - Buscar celular por modelo            ");
        console.log("            4 - Atualizar Dados                      ");
        console.log("            5 - Remover unidade do estoque           ");
        console.log("            6 - Adicionar unidade ao estoque         ");
        console.log("            7 - Remover modelo do estoque            ");
        console.log("            8 - Sair                                 ");
        console.log("                                                     ");
        console.log("_____________________________________________________");
        console.log("                                                     ");



       

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 8) {
            console.log("\nSessão encerrada. Tenha um ótimo dia!!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar novo Celular\n\n");
                let marca = readlinesync.question("Digite a marca: ");
                let modelo = readlinesync.question("Digite o modelo: ");
                let capacidade = readlinesync.questionInt("Digite a capacidade (GB): ");
                let quantidade = readlinesync.questionInt("Digite a quantidade: ");
                let preco = readlinesync.questionFloat("Digite o preço: ");
                let temCaneta = readlinesync.keyInYNStrict("O celular possui caneta touch? ");
                
                const novoCelular: Celular = new CelularAcessorio(marca, modelo, capacidade, quantidade, preco, temCaneta);
                celulares.cadastrar(novoCelular);
                console.log(`Celular ${modelo} cadastrado com sucesso!`);
                
                break;

            case 2:
                console.log("\n\nListar todos os Celulares\n\n");
                celulares.listarTodas();
                console.log(`\n${celulares}`)
                break;

            case 3:
                console.log("\n\nBuscar celular por modelo\n\n");
                const buscaModelo = readlinesync.question("Digite o modelo: ");
                celulares.procurarPorModelo(buscaModelo);
                break;

            case 4:
                console.log("\n\nAtualizar Dados\n\n");
                const atualizarDados = readlinesync.question("Digite o modelo do celular a atualizar: ");
                const celularAtual = celulares.buscarNoArray(atualizarDados);

                if (celularAtual){
                 let novoPreco = readlinesync.questionFloat(`Digite o novo preço (${celularAtual.preco}): `);
                 let novaQuantidade = readlinesync.questionInt(`Digite a nova quantidade (${celularAtual.quantidade}): `);

                celularAtual.preco = novoPreco;
                celularAtual.quantidade = novaQuantidade;

                celulares.atualizar(celularAtual);
                console.log("Celular Atualizado com Sucesso!"); 
                 }else {

                    console.log("Modelo nao encontrado!");
                } 
                break;

            case 5:
                console.log("\nRemover unidade do estoque\n");
                const modeloRemover = readlinesync.question("Digite o modelo: ");
                const quantidadeRemover = readlinesync.questionInt("Quantidade: ");
                celulares.removerProduto(modeloRemover, quantidadeRemover);
                break;

            case 6:
                console.log("\n\nAdicionar unidade ao estoque\n\n");

                const modeloAdicionar = readlinesync.question("Digite o modelo: ");
                const quantidadeAdicionar = readlinesync.questionInt("Quantidade: ");
                celulares.adicionarProduto(modeloAdicionar, quantidadeAdicionar);
                break;

            case 7:
                console.log("\nApagar modelo do estoque\n");
                const modeloApagar = readlinesync.question("Digite o modelo: ");
                celulares.deletar(modeloApagar);    

                break;
         
            default:
                console.log("\nOpção Inválida!\n");
                break;
            }        

        }catch (erro) {
            console.log ("Ocorreu um erro!")
        }
    }
}

export function sobre(): void {
    console.log("\n____________________________________________________");
    console.log("Projeto Desenvolvido por: Mirelly L. Santos ");
    console.log("https://github.com/mirellyestadv-gif");
    console.log("______________________________________________________");
}

main();