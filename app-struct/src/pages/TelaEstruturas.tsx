import BotaoAcesso from "../components/BotaoAcesso";


function TelaEstruturas(){

    function acessarArray(){

        alert('Acessando Array/Lista dinâmica!')

    }


    return(
        <main>
            <h1>Escolha uma estrutura para visualizar:</h1>

            <nav>
                <BotaoAcesso nome="Lista (Array) dinâmica" onclick={acessarArray}/>
            </nav>

        </main>
    )
}

export default TelaEstruturas