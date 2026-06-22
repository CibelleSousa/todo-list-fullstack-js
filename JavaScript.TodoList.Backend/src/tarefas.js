const arquivo = 'src/lista-de-tarefas.json'
import { promises as fs} from 'node:fs'

export async function lerTarefas(){
    try {
        const conteudo = await fs.readFile(arquivo)
        return JSON.parse(conteudo)
    } catch (error) {
        console.error(`Erro ao ler arquivo das tarefas em ${arquivo}: ${error.message}`)
        return []
    }
}

export async function gravarTarefas(tarefas){
    try {
        await fs.writeFile(arquivo, JSON.stringify(tarefas, null, 2))
    } catch (error) {
        console.error(`Erro ao gravar arquivo das tarefas em ${arquivo}: ${error.message}`)
    }
}