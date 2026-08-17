const zod = require("zod");

const createTodos = zod.object({
    title: zod.string().min(1),
    description: zod.string().min(1)
})

const updateTodos=zod.object({
    id: zod.string()
})

module.exports = {
    createTodos: createTodos,
    updateTodos: updateTodos
}