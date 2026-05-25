const posts = require('../data/posts')

function index(req, res) {
    res.json(posts)
}

function show(req, res, next) {
    const post = posts.find(
        post => post.id === parseInt(req.params.id)
    )

    if (!post) {
        const error = new Error('Post non trovato')
        error.statusCode = 404
        return next(error)
    }
    res.json(post)
}

function store(req, res) {
    const newPost = {
        id: posts[posts.length - 1].id + 1,
        title: req.body.title,
        content: req.body.content,
        image: req.body.image,
        tags: req.body.tags
    }
    posts.push(newPost)
    console.log(posts)
    res.status(201).json(newPost)
}

function update(req, res) {
    const post = posts.find(
        post => post.id === parseInt(req.params.id)
    )

    post.title = req.body.title;
    post.content = req.body.content;
    post.image = req.body.image;
    post.tags = req.body.tags;

    console.log(posts)

    res.json(post)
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