//CRIANDO A FUNÇÃO PARA CALCULAR DESCONTOS
const calcDesconto =(objCadastro) => {
    let resulCalc = ''
if((objCadastro.idade < 18) ||(objCadastro.produto <=3000)){
    resulCalc = 'insento de Desconto'
}else if(objCadastro.valor <= 3001){
    resulCalc = (objCadastro.valor) * 0.05
}else if(objCadastro.<=8000){
}else if(objCadastro.valor <= 8001){
    resulCalc = (objCadastro.valor) * 0.10
}else if(objCadastro.<=12000){
}else if(objCadastro.valor <= 12001){
    resulCalc = (objCadastro.valor) * 0.15
}else if(objCadastro.<=20000){
}else{
    resulCalc = objCadastro.valor * 0.20
}
    
    

return resulCalc

}

export{calcValor}