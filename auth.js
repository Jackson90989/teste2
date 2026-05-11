//function to clean message error
function ocultMessage() {
    const mensagem = document.getElementById("erro")

    if (!mensagem) {
        return;
    }

    mensagem.className = "alert alert-dark invisible mb-0";
    mensagem.texto = "";
}



//função para mostrar erro
function mensagem(tipo, texto) {
    const mensagem = document.getElementById("erro");

    if (!mensagem) {
        return;
    }
    mensagem.className = "alert alert-" + tipo + "mb-0";
    mensagem.textContent = texto;

}




function irParaCadastro() {
    window.location.href = "cadastro.html"
}


async function register() {
    const Email = document.getElementById("Email").value;
    const Senha = document.getElementById("Senha").value;
    const Resenha = document.getElementById("resenha").value;
    const Nome = document.getElementById("Nome").value;
    // const Telefone = document.getElementById("Telefone").value;
    const Objetivo = document.getElementById("objetivo").value;
    const Sexo = document.querySelector(`input[name="genero"]:checked`).value;
    // const Nascimento = document.getElementById("objetivo").value;
    

//save  id from input and bottom
    


    //making validation email
    if (Email === "") {
        mensagem("danger", "email requerido");
        return;
    }

    

    //verifica se a senhaestá correta
    if (Senha != Resenha) {



       if (Senha === "") {
        mensagem("danger", "Senha requerida");
        return;
    }

    }


    //criando um json do usuario
  
    const usuario = {
        Nome: Nome,
        email: Email, // Corrigido para minúsculo
        Senha: Senha,
        Sexo: Sexo,
        Objetivo: Objetivo,
        DataCadastro: new Date().toDateString()
    }


    const novo = await addUser(usuario);


}

function criarSessao(usuario){

    localStorage.setItem("usuarioLogado", usuario.id);
    

}

// const btnSalvar = document.getElementById("salvar")
// btnSalvar.addEventListener("click", register)


//fazendo autenticação/login
async function login() {

    window.location.href = "html/IMCcalc.html";
   // alert("Login em desenvolvimento, aguarde a próxima atualização");
    /*const email = document.getElementById("email").value;
    const resenha = document.getElementById("password").value;


    const usuario = await getUserByEmail(email);
      alert("Usuario: " + usuario.email + " Senha: " + usuario.resenha);


    if (email === "") {
        mensagem("danger", "email requerido");
        return;
    }

    if (!usuario) {
        mensagem("danger", "usuario não existe");
        return;
    }


    
    if (usuario.resenha != resenha) {
        mensagem("danger", "senha invalida")
        return;

    }

  criarSessao(usuario)
  alert("Bem Vindo " + usuario.Nome);

    
    
    //window.location.href = "IMCcalc.html"*/
 

}


/*async function logout() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "cadastro.html"

}*/


document.addEventListener("DOMContentLoaded", function (){
    const btnSalvar = document.getElementById("salvar")
if(btnSalvar){
    btnSalvar.addEventListener("click", register);
}

const btnEntrar = document.getElementById("btn-login");
if (btnEntrar){
    btnEntrar.addEventListener("click", login);
    
}

const btnCadastrar = document.getElementById("cadastrar");
if (btnCadastrar){
    btnCadastrar.addEventListener("click",register)
}
    
}

)

// //register event click in cadastro.html
// const btnSalvar = document.getElementById("salvar")
// btnSalvar.addEventListener("click", register)
// //register event entra in login
// const btnEntrar = document.getElementById("btn-login");
// btnEntrar.addEventListener("click", login);

// //register event to Irparacadastro
// const btnCadastrar = document.getElementById("entra")
// btnCadastrar.addEventListener("click", irParaCadastro)

