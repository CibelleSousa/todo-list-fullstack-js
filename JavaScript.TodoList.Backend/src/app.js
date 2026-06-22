import express from 'express'
import cors from 'cors'
import { gravarTarefas, lerTarefas } from './tarefas.js'
import { promises as fs } from 'node:fs'
import passport from 'passport'
import { Strategy as GitHubStrategy } from 'passport-github2'
import session from 'express-session'
import { CORS_ORIGIN, SESSION_SECRET, CLIENT_ID, CLIENT_SECRET, CALLBACK_URL, AUTH_REDIRECT } from '../config.js'


const app = express()

app.use(cors({ origin: CORS_ORIGIN, credentials: true }))
app.use(express.json())
app.use(session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: true 
}))
app.use(passport.initialize())
app.use(passport.session())

passport.use(new GitHubStrategy({
    clientID: CLIENT_ID,
    clientSecret: CLIENT_SECRET,
    callbackURL: CALLBACK_URL
  },
  function(accessToken, refreshToken, profile, done) {
    return done(null, profile);
  }
));

app.get('/auth/github',
    passport.authenticate('github', { scope: [ 'user:email' ] }));

app.get('/auth/github/callback', 
    passport.authenticate('github', { failureRedirect: '/' }),
    function(req, res) {
        // Successful authentication, redirect home.
        res.redirect(AUTH_REDIRECT);
});

passport.serializeUser((user, done) =>{
    done(null, { usuario: user.displayname })
})

passport.deserializeUser((user, done) =>{
    done(null, user)
})

async function validarAutenticacao(request, response, next) {
    if (request.isAuthenticated()) {
        next()
    } else {
        response.status(401).json({ erro: "Necessário autenticar no GitHub" })
    }
}

app.get('/logout', (request, response, next) => {
    request.logout(err => {
        if (err) {
            next(err)
        } else {
            response.redirect('/')
        }
    })
})

/*// Valida com tokens
async function validarAutenticacao(request, response, next) {
    try{
        const token = request.headers["authorization"]?.split(' ')[1]

        if (!token){
            response.status(401).json({ erro: "Token não informado" })
        }

        const tokens = JSON.parse(await fs.readFile('src/tokens.json'))
        if (tokens.includes(token)) {
            next()
        } else {
            response.status(401).json({ erro: "Token inválido" })
        }
    } catch {
        return response.status(500).json({erro: 'Erro ao processar token.'})
    }
}*/

app.get('/', (request, response) => {
    response.send(`Hello Tarefas`)
})

// CRUD = Read + Create + Update + Delete

app.get('/tarefas', validarAutenticacao, async (request, response) => {
    try {
        const tarefas = await lerTarefas()
        return response.json(tarefas)
    } catch {
        return response.status(500).json({erro: 'Não foi possível obter as tarefas.'})
    }
})

app.get('/tarefa/:id', validarAutenticacao, async (request, response) => {
    try {
        const tarefas = await lerTarefas()
        const tarefa = tarefas.find((tarefa) => {return tarefa.id == request.params.id})
        return tarefa ? response.json(tarefa) : response.status(404).json({ erro: 'A tarefa não existe.' })
    } catch {
        return response.status(500).json({erro: 'Não foi possível obter a tarefa.'})
    }
})

app.post('/tarefa', validarAutenticacao, async (request, response) => {
    try {
        const { descricao, completa } = request.body

        if (typeof descricao !== 'string' || descricao.trim() === '') {
            return response.status(400).json({ erro: 'O campo "descricao" é obrigatório e deve ser texto.' })
        }
        if (typeof completa !== 'boolean' && completa !== undefined) {
            return response.status(400).json({ erro: 'O campo "completa" deve ser um booleano.' })
        }

        const novaTarefa = {
            "id": Date.now(),
            descricao,
            completa: completa ? true : false
        }
        const tarefas = await lerTarefas()
        tarefas.push(novaTarefa)
        await gravarTarefas(tarefas)
        return response.status(201).json(novaTarefa)
    } catch {
        return response.status(500).json({erro: 'Não foi possível criar a tarefa.'})
    }
})

app.put('/tarefa/:id', validarAutenticacao, async (request, response) => {
    try {
        const { descricao, completa } = request.body

        const tarefas = await lerTarefas()
        const index = tarefas.findIndex((tarefa) => {return tarefa.id == request.params.id})

        if(index < 0){
            return response.status(404).json({ erro: 'A tarefa não existe.' })
        }

        if (typeof descricao !== 'string' && descricao !== undefined) {
            return response.status(400).json({ erro: 'O campo "descricao" é obrigatório e deve ser texto.' })
        }
        if (typeof completa !== 'boolean' && completa !== undefined) {
            return response.status(400).json({ erro: 'O campo "completa" deve ser um booleano.' })
        }

        if (descricao !== undefined) {
            tarefas[index].descricao = descricao
        }
        if (completa !== undefined) {
            tarefas[index].completa = completa
        }
        
        await gravarTarefas(tarefas)
        return response.json(tarefas[index])
    } catch {
        return response.status(500).json({erro: 'Não foi possível atualizar a tarefa.'})
    }
})

app.delete('/tarefa/:id', validarAutenticacao, async (request, response) => {
    try {

        const tarefas = await lerTarefas()
        const index = tarefas.findIndex((tarefa) => {return tarefa.id == request.params.id})

        if(index < 0){
            return response.status(404).json({ erro: 'A tarefa não existe.' })
        }

        tarefas.splice(index, 1)
        await gravarTarefas(tarefas)

        return response.status(204).send()
    } catch {
        return response.status(500).json({erro: 'Não foi possível apagar a tarefa.'})
    }
})

app.patch('/tarefa/:id/completa', validarAutenticacao, async (request, response) => {
    try {
        const tarefas = await lerTarefas()
        const index = tarefas.findIndex((tarefa) => {return tarefa.id == request.params.id})

        if(index < 0){
            return response.status(404).json({ erro: 'A tarefa não existe.' })
        }

        tarefas[index].completa = true
        
        await gravarTarefas(tarefas)
        return response.json(tarefas[index])
    } catch {
        return response.status(500).json({erro: 'Não foi possível marcar a tarefa como completa.'})
    }
})

app.patch('/tarefa/:id/incompleta', validarAutenticacao, async (request, response) => {
    try {
        const tarefas = await lerTarefas()
        const index = tarefas.findIndex((tarefa) => {return tarefa.id == request.params.id})

        if(index < 0){
            return response.status(404).json({ erro: 'A tarefa não existe.' })
        }

        tarefas[index].completa = false
        
        await gravarTarefas(tarefas)
        return response.json(tarefas[index])
    } catch {
        return response.status(500).json({erro: 'Não foi possível marcar a tarefa como pendente.'})
    }
})

function start(port) {
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    })

}

export default {
    start,
    express: app
}