import express from 'express'
import { createUser, getAllUsers, deleteUsers } from './controllers/userController.js' // Usar o { } quando for mais de uma função a ser importada

const router = express.Router()

router.post('/cadastro', createUser)
router.get('/listar', getAllUsers)
router.delete('/deletar/:id', deleteUsers)

export default router