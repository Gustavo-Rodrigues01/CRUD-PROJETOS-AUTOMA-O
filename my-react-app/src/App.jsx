import { useState } from "react";

function App() {

    const [projetos, setProjetos] = useState([]);

    const [nome, setNome] = useState("");
    const [cliente, setCliente] = useState("");
    const [status, setStatus] = useState("Em andamento");

    const [editando, setEditando] = useState(null);

    function salvar() {

        if(nome === "" || cliente === ""){
            alert("Preencha todos os campos!");
            return;
        }

        const projeto = {
            nome,
            cliente,
            status
        };

        if(editando === null){

            setProjetos([...projetos, projeto]);

        }else{

            const lista = [...projetos];
            lista[editando] = projeto;
            setProjetos(lista);
            setEditando(null);

        }

        limpar();

    }

    function editar(index){

        setNome(projetos[index].nome);
        setCliente(projetos[index].cliente);
        setStatus(projetos[index].status);

        setEditando(index);

    }

    function excluir(index){

        if(confirm("Deseja excluir o projeto?")){

            const lista = projetos.filter((_,i)=> i !== index);
            setProjetos(lista);

        }

    }

    function limpar(){

        setNome("");
        setCliente("");
        setStatus("Em andamento");

    }

    return(

        <div className="container">

            <h1>Projetos de Automação</h1>

            <div className="form">

                <input
                    type="text"
                    placeholder="Nome do Projeto"
                    value={nome}
                    onChange={(e)=>setNome(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Cliente"
                    value={cliente}
                    onChange={(e)=>setCliente(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e)=>setStatus(e.target.value)}
                >
                    <option>Em andamento</option>
                    <option>Concluído</option>
                    <option>Pausado</option>
                </select>

                <button onClick={salvar}>
                    {editando === null ? "Cadastrar" : "Atualizar"}
                </button>

            </div>

            <table>

                <thead>

                    <tr>

                        <th>Projeto</th>
                        <th>Cliente</th>
                        <th>Status</th>
                        <th>Ações</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        projetos.length === 0 ?

                        <tr>

                            <td colSpan="4">
                                Nenhum projeto cadastrado.
                            </td>

                        </tr>

                        :

                        projetos.map((projeto,index)=>(

                            <tr key={index}>

                                <td>{projeto.nome}</td>

                                <td>{projeto.cliente}</td>

                                <td>{projeto.status}</td>

                                <td>

                                    <button
                                        className="editar"
                                        onClick={()=>editar(index)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="excluir"
                                        onClick={()=>excluir(index)}
                                    >
                                        Excluir
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default App;