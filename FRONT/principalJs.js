
        function criarObjetoParaEnviar(){
            let formData = {
                nome: document.getElementById("nome").value,
                cpf: document.getElementById("cpf").value,
                data_nascimento: parseInt(document.getElementById("data_nascimento").value),
            }

            return formData;
        }

        async function postAluno(event) {
            event.preventDefault();
            
            let formData = criarObjetoParaEnviar();
            
            try {
                let response = await fetch("http://localhost:8080/api/alunos", {
                method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                });
    
                if(!response.ok){
                    alert("Erro do back-end" + response.status)
                    return
                }
    
                let data = await response.json()
    
                alert("Aluno Cadastrado com Sucesso!");
            } catch (error) {
                alert("Erro na requisição: " + error.message)
                
            }
        }

        // ##### Funções para o carregar dados da tela(GET)
        function criarListaDeAlunos(data){
            let lista = document.getElementById("listaAlunos");
            lista.innerHTML = "";
            data.forEach(aluno => {
                let item = document.createElement("li");
                item.textContent = `ID: ${aluno.id} - Nome: ${aluno.nome} - Cpf: ${aluno.cpf} - Nascimento: ${aluno.data_nascimento}`;
                
                // botão de editar
                let btnLink = document.createElement("button");
                btnLink.textContent = "Editar";
                btnLink.target = "_blank";
                btnLink.style.marginLeft = "10px";
                btnLink.onclick = function() {
                    window.open(`principalEdit.html?id=${aluno.id}`, '_blank');
                };
                item.appendChild(btnLink);

                // botão de deletar
                let btnDeletar = document.createElement("button")
                btnDeletar.textContent = "Deletar";
                btnDeletar.style.marginLeft = "10px";
                btnDeletar.onclick = function(){
                    deletarAluno(aluno.id)
                }
                item.appendChild(btnDeletar);

                lista.appendChild(item);
            });
        }

        async function getAlunos(event) {
            event.preventDefault()

            let idBusca = document.getElementById("idBusca").value; // acrecentando filtro de nome a busca, caso necessário

            if (idBusca !== null){
              getAlunoPorId(idBusca)
            }

                try {
                let response = await fetch(`http://localhost:8080/api/alunos`, {
                method: "GET",
                    headers: { "Content-Type": "application/json" },
                });
    
                if(!response.ok){
                    alert("Erro do back-end" + response.status)
                    return
                }
    
                let data = await response.json()

                criarListaDeAlunos(data);
                } catch (error) {
                    alert("Erro na requisição: " + error.message)
                }
        }

      async function getAlunoPorId(id) {
         
            try {
                let response = await fetch(`http://localhost:8080/api/alunos/${id}`, {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                });
    
                if(!response.ok){
                    alert("Erro do back-end " + response.status);
                    return
                }

                let data = await response.json();
              criarListaDeAlunos(data);

            } catch (error) {
                alert("Erro na requisição: " + error.message)
            }
        }



        // ##### Funções para o deletar(DELETE)
        async function deletarAluno(id) {
            if (confirm("Tem certeza que deseja deletar este Aluno?")) {
                try {
                    let response = await fetch(`http://localhost:8080/api/alunos/${id}`, {
                    method: "DELETE",
                        headers: { "Content-Type": "application/json" },
                    });
        
                    if(!response.ok){
                        alert("Erro do back-end" + response.status)
                        return
                    }
                    alert("Aluno deletado com sucesso!");
                    getAlunos();

                } catch (error) {
                    alert("Erro na requisição: " + error.message)
                }
            }
        }

        document.addEventListener("DOMContentLoaded", () => {
            document.getElementById("alunoForm").addEventListener("submit", postAluno);
            document.getElementById("alunoBusca").addEventListener("submit", getAlunos);
        });