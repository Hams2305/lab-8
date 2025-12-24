const express =  require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello, from server!');
});

const posts = [
    { id: 1, name: 'Hello', content: 'I am making a rest api', comments: [
        {comment: 'This is a great start!'},
        {comment: 'Keep up the good work!'}
    ] },
    { id: 2, title: 'Hi', content: 'I am creating a web application', comments: [] }
];

app.get('/posts', (req, res) => {
    res.json(posts);
});

app.post('/posts', (req, res) => {
    const post = req.body;
    post.id = posts.length + 1;
    post.comments = [];
    posts.push(post);
    res.status(201).json(post);
});

app.get('/posts/:id', (req, res) => {
    const id = req.params.id;
    res.json(posts.find(post => post.id == id));
})

app.get('/posts/:id/comments', (req, res) => {
    const id = req.params.id;
    const post = posts.find(post => post.id == id);
    res.json(post.comments);
});

app.post('/posts/:id/comments', (req, res) => {
    const id = req.params.id;
    const comment = req.body;
    const post = posts.find(post => post.id == id);
    post.comments.push(comment);
    res.status(201).json(comment);
});



app.listen(3000, () => {
    console.log('Server http://localhost:3000');
});