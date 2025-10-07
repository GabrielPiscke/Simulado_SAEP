  // ## Função para buscar os dados do Livro(GET)
        // funcao que vai pegar o id que esta na url e iniciar a busca dos dados
        function paramUrl(){
            const params = new URLSearchParams(window.location.search);
            const id = params.get("id");
            console.log(id);
            if (id) {
                getAlunoPorId(id);
            }
        }

        function preencheCamposForm(data){
            document.getElementById("alunoId").value = data.id;
            console.log(data.id);
            document.getElementById("nome").value = data.nome;
            document.getElementById("cpf").value = data.cpf;
            document.getElementById("data_nascimento").value = data.data_nascimento;
           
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
                preencheCamposForm(data);

            } catch (error) {
                alert("Erro na requisição: " + error.message)
            }
        }

        // ## Editar livros(PUT)
        function criarObjetoJson(){
            let formData = {
                nome: document.getElementById("nome").value,
                cpf: document.getElementById("cpf").value,
                data_nascimento: document.getElementById("data_nascimento").value
            };

            return formData;
        }

        async function putAluno(event) {
            event.preventDefault();
            let id = document.getElementById("alunoId").value;
            console.log(id);
            let formData = criarObjetoJson()
            console.log(formData);

            try {
                let response = await fetch(`http://localhost:8080/api/alunos/${id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                });
    
                if(!response.ok){
                    alert("Erro do back-end " + response.status);
                    return
                }

                let data = await response.json();
                alert("Sucesso: " + JSON.stringify(data));

            } catch (error) {
                alert("Erro na requisição: " + error.message)
            }
        }

        document.addEventListener("DOMContentLoaded", () => {
            document.getElementById("alunoForm").addEventListener("submit", putAluno);
            paramUrl();
        });