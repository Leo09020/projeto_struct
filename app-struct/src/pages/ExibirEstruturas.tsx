import {useRef, useState} from "react"
import ListaDinamica from "../structures/listaDinamica";

function ExibirEstruturas(){

    const [tipoDado, setTipo] = useState("")
    const [tipoOperacao, setOperacao] = useState("")
    const [dado, setDado] = useState("")
    const [, atualizar] = useState(0)

    const lista = useRef<ListaDinamica<string | number> | null>(null)

    function escolherTipo(tipo: string) {

        setTipo(tipo)

        lista.current = new ListaDinamica<string | number>()

        setOperacao("")
        setDado("")
    }

    function adicionarElemento(){

        if (!lista.current || dado.trim() === "") return

        if (tipoDado === "number") {

            const numero = Number(dado)

            if (!Number.isFinite(numero)) return

            lista.current.push(numero)

        } else {

            lista.current.push(dado)

        }

        setDado("")
        atualizar(prev => prev + 1)
    
    }

    function removerElemento() {

        if (!lista.current) return

        lista.current.pop()

        atualizar(prev => prev + 1)
    }

    return(

        <main>
            <h1>Lista Dinâmica: </h1>

            
            <p>Escolha um tipo de dado para representar: </p>

                
            <select value={tipoDado} onChange={(e) => escolherTipo(e.target.value)}>

                <option value="">Selecione: </option>

                <option value='string'>string</option>

                <option value='number'>inteiro</option>

            </select>

            {/*Verificação do tipo de dado para visualização da estrutura e operações*/}
            {tipoDado !== "" && (

                <section>
                    <h2>Visualização da estrutura: </h2>

                    <h2>Operações: </h2>

                    <button onClick={() => setOperacao("push")}>
                        Push
                    </button>

                    <button onClick={removerElemento}>
                        Pop
                    </button>   

                    {tipoOperacao === "push" &&(

                        <div>
                            
                            <input
                                type={tipoDado === "number" ? "number" : "text"}
                                value={dado}
                                onChange={(e) => setDado(e.target.value)}
                            />

                            <button onClick={adicionarElemento}>
                                Enviar
                            </button>

                        </div>

                    )}

                </section>

            )}


        </main>

    )
}

export default ExibirEstruturas