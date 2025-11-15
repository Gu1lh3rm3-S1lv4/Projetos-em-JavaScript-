//Selecione o botão pelo ID
var nome = document.getElementById('inome');
var sobrenome = document.getElementById('isobrenome');
var email = document.getElementById("email");
var senha = document.getElementById("isen");

button.addEventListener("click", function(){
 if (email.value == '' || senha.value == ''
    //|| nome.value =='' || senha.value ==''
 ){
    alert("Campo obrigatório não preenchido");
}else{
    alert("Campos preenchidos com sucesso");
}

});