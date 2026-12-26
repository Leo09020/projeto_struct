import '../App.css'

interface tipoAcesso{
    nome: string
    onclick(): void
}

function BotaoAcesso({nome, onclick}:tipoAcesso){

    return (
        <button type='button' onClick={onclick}>{nome}</button>
    )

}

export default BotaoAcesso