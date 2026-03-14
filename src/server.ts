import fastify from "fastify"

const app = fastify()

app.get('/', async (req, res) => {
    res.send("Está funcionando")
})

app.listen({
    port: 3003
}, () => {
    console.log("API rodando na porta 3003")    
})
