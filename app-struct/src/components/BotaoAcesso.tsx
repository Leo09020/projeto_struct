import '../App.css'

interface tipoAcesso{
    nome: string
}

function BotaoAcesso({nome}:tipoAcesso){

    return (
        <button>{nome}</button>
    )

}

export default BotaoAcesso