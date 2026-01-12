const sobre = document.querySelector("#about");
const formulario = document.querySelector("#formulario");
const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

async function getApiGithub(){

    try{
        const dadosPerfil = await fetch('https://api.github.com/users/anapaula-sds');
        const perfil= await dadosPerfil.json();

        let conteudo = 
          `<img src="${perfil.avatar_url}" alt="Foto do Perfil do Github - ${perfil.name}">

            <article id="about_texto">
                <h2>Sobre a NAVCODE</h2>
                <p>A NavCode Tech é uma empresa de tecnologia especializada no desenvolvimento de soluções digitais sob medida. <br>Atuamos criando sistemas, aplicações web, automações e integrações que ajudam empresas a otimizar processos, ganhar eficiência e escalar seus resultados com segurança e performance. <br>Nosso foco está em transformar necessidades reais de negócio em soluções tecnológicas inteligentes, utilizando boas práticas de desenvolvimento, arquitetura limpa e tecnologias modernas. <br> </p>
                <p>Ana Paula Santana da Silva,CEO e fundadora da NavCode Tech. Formada em Sistemas de Informação, estudante de Ciência de Dados e especializada em Desenvolvimento Full Stack JavaScript, atuo diretamente no planejamento, desenvolvimento e entrega das soluções criadas pela empresa.<br>
                </p>

                <div id="about_github" class="flex about_github">
                    <a href="${perfil.html_url}" target="_blank" class="botao"
                    >
                        Github
                    </a>
                    <p>${perfil.followers} Seguidores</p>
                    <p>${perfil.public_repos} Repositorios</p>
                </div>
            </article>
            `;
            sobre.innerHTML += conteudo;

    }catch(error){
        console.error(error);
    }
}

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    /*VALIDAÇÃO DO NOME*/

    const campoNome = document.querySelector("#nome");
    const txtNome = document.querySelector("#txtNome");

    if(campoNome.value.length < 3){
        txtNome.innerHTML = "O campo deve ter no mínimo 3 caracteres";
        campoNome.focus();
        return;
    }else{
        txtNome.innerHTML = "";
    }

    /*VALIDAÇÃO DO E-MAIL*/

    const campoEmail = document.querySelector("#email");
    const txtEmail = document.querySelector("#txtEmail");

    if(!campoEmail.value.match(emailRegex)){
        txtEmail.innerHTML = "Digite um e-mail válido";
        campoEmail.focus();
        return;
    }else{
        txtEmail.innerHTML = "";
    }

    /*VALIDAÇÃO DO ASSUNTO*/
    
    const campoAssunto = document.querySelector("#assunto");
    const txtAssunto = document.querySelector("#txtAssunto");

    if(campoAssunto.value.length < 5){
        txtAssunto.innerHTML = "O Assunto deve ter no mínimo 5 caracteres";
        campoAssunto.focus();
        return;
    }else{
        txtAssunto.innerHTML = "";
    }

    formulario.submit();
        
});
    getApiGithub();