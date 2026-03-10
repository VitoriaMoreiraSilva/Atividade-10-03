let operacao = '+'
let n1 = 10
let n2 = 2
switch(operacao) {

case '+':
    console.log( n1 + n2);
    break;

 case '-':
     console.log(n1 - n2);
     break;

 case '/':
     console.log(n1 / n2);
      break;

 case '*':
       console.log(n1 * n2);
         break;

 default:
            console.log("Operação não suportada!")
}