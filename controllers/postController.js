const posts = require('../data/posts')

function index(req, res) {
    res.json(posts)
}

function show(req, res) {
    const post = posts.find(
        post => post.id === parseInt(req.params.id)
    )
    res.json(post)
}

function store(req, res) {
    res.send('Creazione nuovo post')
}

function update(req, res) {
    res.send(`Modifica post ${req.params.id}`)
}

function destroy(req, res) {
    const postId = parseInt(req.params.id)
    const postIndex = posts.findIndex(
        post => post.id === postId
    )

    posts.splice(postIndex, 1)
    console.log(posts)
    res.sendStatus(204)
}

module.exports = {
    index,
    show,
    store,
    update,
    destroy
}