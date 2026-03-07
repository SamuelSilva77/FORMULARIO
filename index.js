//SPANS
let nomeM = document.getElementById("nome")
let sobrenomeM = document.getElementById("sobrenome")
let nascimentoM = document.getElementById("data")
let emailM = document.getElementById("conta")
let senhaM = document.getElementById("chave")
let CsenhaM = document.getElementById("chaveC")

function enviar() {      

    //NOME
    let nome = document.getElementById("firstname").value;
    if (!nome) {
        nomeM.innerHTML = "Preencha o nome"
    }else{
        nomeM.innerHTML = ""
    }

    //SOBRENOME
    let sobrenome = document.getElementById("lastname").value;
    if(!sobrenome){
        sobrenomeM.innerHTML = "Preencha o campo"
    }else{
        sobrenomeM.innerHTML = ""
    }

    //NASCIMENTO
    let nascimento = document.getElementById("nascimento").value;
    if(!nascimento){
        nascimentoM.innerHTML = "Coloque sua data"
    }else{
        nascimentoM.innerHTML = ""
    }



    //E-MAIL
    let email = document.getElementById("email").value;

    if(!email){
        emailM.innerHTML = "Coloque seu E-mail"
    }else{
        emailM.innerHTML = ""
    }


    //SENHA
    
    let senha = document.getElementById("senha").value;

    if(!senha){
        senhaM.innerHTML = "Coloque a sua senha"
    }else{
        senhaM.innerHTML  = ""
    }

    //CONFIRMAR SENHA

    let Csenha = document.getElementById("Csenha").value;

    let verificar = Csenha == senha;

    if(!Csenha || !verificar){
        CsenhaM.innerHTML = "Confirme sua senha"
    }else{
        CsenhaM.innerHTML = ""
    }


    //ENVIAR 
    console.log(verificar)
    if(nome && nascimento && sobrenome && email && senha &&  Csenha == senha){
        alert("Formulário enviado com sucesso")
    }
}

