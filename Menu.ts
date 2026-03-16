import readlinesync = require ("readline-sync");

export function main() {

    let opcao: number;

    while (true) {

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
        console.log("            7 - Apagar modelo do estoque             ");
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
                break;

            case 2:
                console.log("\n\nListar todos os Celulares\n\n");
                break;

            case 3:
                console.log("\n\nBuscar celular por modelo\n\n");
                break;

            case 4:
                console.log("\n\nAtualizar Dados\n\n");
                break;

            case 5:
                console.log("\n\nRemover unidade do estoque\n\n");
                break;

            case 6:
                console.log("\n\nAdicionar unidade ao estoque\n\n");
                break;

            case 7:
                console.log("\n\nApagar modelo do estoque\n\n");
                break;

         
            default:
                console.log("\nOpção Inválida!\n");
                break;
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