
import express from 'express'

const app = express()
app.use(express.json())

class User {
    constructor(
        public id:number,
        public dni:string,
        public name:string,
        public surname:string,
        public email:string
    ) {}
}

const users: User[] = [
    new User(1, "44111222", "John", "Doe", "johndoe@gmail.com"),
    new User(2, "43111222", "Jane", "Doe", "janedoe@gmail.com")
]

// Recuperar todos los usuarios (Get All)
app.get("/api/v1/user", (req, res) => {
    res.status(200).json(users)
})

// Recuperar usuario (Get One)
app.get("/api/v1/user/:id", (req, res) => {
    const user = users.find((u) => u.id === parseInt(req.params.id))
    if (!user) {
        res.status(404).json({message: "Usuario no encontrado"})
        return
    }
    res.status(200).json(user)
})

// Crear usuario (Add)
app.post("/api/v1/user", (req, res) => {
    const {id, dni, name, surname, email} = {
        id: parseInt(req.body.id),
        dni: req.body.dni,
        name: req.body.name,
        surname: req.body.surname,
        email: req.body.email,
    }
    const user = new User(id, dni, name, surname, email)
    users.push(user)
    res.status(201).json(user)
})

// Modificar usuario (Update)
app.put("/api/v1/user/:id", (req, res) => {
    const user = users.find((u) => u.id === parseInt(req.params.id))
    if (!user) {
        res.status(404).json({message: "Usuario no encontrado"})
        return
    }
    user.id = parseInt(req.body.id),
    user.dni = req.body.dni,
    user.name = req.body.name,
    user.surname = req.body.surname,
    user.email = req.body.email,
    res.status(200).json(user)
})


// Eliminar usuario (Delete)
app.delete("/api/v1/user/:id", (req, res) => {
    const userIdx = users.findIndex((u) => u.id === parseInt(req.params.id))
    if (userIdx === -1) {
        res.status(404).json({message: "Usuario no encontrado"})
        return
    }
    const deletedUser = users.splice(userIdx, 1)
    res.status(200).json(deletedUser)
})

app.listen(3000, () => {
    console.log("Server running on https://localhost:3000/");
})