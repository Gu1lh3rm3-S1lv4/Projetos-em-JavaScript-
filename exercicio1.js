
let idade = parseInt(prompt('informe sua idade'));
let body = document.body;
let msg = document.getElementById('mensagem');

if(idade <= 18){
   body.style.background = 'darkred';
   msg.style.fontsize = 'xx-large';
   msg.style.color = 'cornsilk';
   msg.inneiHMTL = 'voce é maior de idade';
} else{
    body.style.background = 'aquamarine';
    msg.style.fontsize = "xx-large";
    msg.style.color = 'cadeblue';
    msg.inneiHMTL = 'voçe é menor de idade';

}

