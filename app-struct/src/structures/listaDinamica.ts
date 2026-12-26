class ListaDinamica<T>{

    lista: T[] = []

    public push(item: T): void {

        this.lista.push(item)

    }

    public pop(): void {

        this.lista.pop()

    }

    public view(): void {

        if (this.lista.length === 0){

            console.log('Lista está vazia')

        } else {
            for (let index = 0; index < this.lista.length; index++){

                console.log(this.lista[index])

            }
        }

    }

    public isEmpty(): void {

        if(this.lista.length === 0){

            console.log('Lista está vazia!')

        } else {

            console.log('Lista não está vazia')

        }

    }

    public size(): number {

        return this.lista.length

    }

    public set(item: T, indice: number): void {

        if(this.lista.length === 0){

            this.lista.push(item)

        } else {

            this.lista[indice] = item

        }

    }

    public insert(item: T, indice: number): undefined  {

        this.lista.push(item)

        for (let index = this.lista.length - 1; index >= indice; index --){

            this.lista[index] = this.lista[index - 1]

        }

        this.lista[indice] = item

    }

}

export default ListaDinamica