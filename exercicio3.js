   function conexao(){
    //cria um novo objeto XMLHttpRequest
    const xhr = new XMLHttpRequest();

    //Configure a solicitação, especificando o metodo (get) e a url
    xhr.open ('get', 'https://jsonplaceholder.typicode.com/posts/1', true);
     //define uma função de callback para lidar com a resposta
     xhr.onload = function() {
      if (xhr.status === 200) {
       //a solicitação foi bem sucedida, e o status da resposta é 200(ok)
       const response = JSON.parse(xhr.responseText);
       console.log('titulo do post', response.title);
     } else {
        //a solicitação falhou
        console.log('ocorreu um erro durante a solicitação');
     }
      };    
       //envia a solicitação
      xhr.send();
    }              
     























