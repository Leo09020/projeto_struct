import '../App.css'
import BotaoAcesso from '../components/BotaoAcesso';

function TelaPrincipal(){

    function acessarEstrutura(){
        alert('Acessando estruturas!')
    }

    function acessarDesafios(){
        alert('Acessando desafios!')
    }

    function infoEstruturas(){
        alert('Acessando informações sobre estruturas!')
    }

    return(
    
        <main>
            <h1>Struct - Aprenda Estruturas de Dados</h1>

            <nav>
                <BotaoAcesso nome='Acessar Estruturas' onclick={acessarEstrutura}/>
                <BotaoAcesso nome='Desafios Struct' onclick={acessarDesafios}/>
                <BotaoAcesso nome='O que é Estrutura de Dados' onclick={infoEstruturas}/>
            </nav>
            
        </main>
    )

}

export default TelaPrincipal