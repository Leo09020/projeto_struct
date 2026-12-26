interface acessarEstrutura{

    nome: string
    onclick():void

}

function EstruturaButton({nome, onclick}: acessarEstrutura){

    return(
        <button type="button" onClick={onclick}>
            {nome}
        </button>
    )

}

export default EstruturaButton