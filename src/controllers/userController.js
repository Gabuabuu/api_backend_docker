import User from '../models/User.js'
import crypto from 'node:crypto'

export const createUser = async (req, res) => {
  try {
    const usersCreate = {
    id: crypto.randomUUID(),
    name: req.body.name,
    age: req.body.age,
    email: req.body.email
  }
  const user = await User.create(usersCreate)
  res.status(201).json(user)
  } catch (error) {
    res.status(500).json({ message: error })
  }
  
}
export const getAllUsers = async(req, res) => {
  const users = await User.findAll()
  res.status(200).json(users)
}
export const deleteUsers = async(req, res) => {
  const user = await User.destroy({
     where: { id: req.params.id }
  })
  res.status(200).json(user)
}

// Export default quando for somente uma função