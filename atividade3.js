let statusCode = 200
switch(statusCode) {

case 200:
    console.log("Ok! Conexão feita com sucesso");
break;

case 404:
    console.log("Página não encontrada!");
    break;

case 500:
console.log("Erro interno do Servidor. O estagiário tropeçou no fio!");
break;

default:
console.log("Erro desconhecido")
}