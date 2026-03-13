//port config
const port = 3001;
//express config
const exp = require('express');
//config the server application
const app = exp();

app.use(exp.json());
app.use(exp.static('public'));
app.use(exp.urlencoded({ extended: true }));


//declare variables
//constants
//cont = when static
//let = when not static

 let name = "Madara";
 let batch = "24.1";

 let username = "";

app.post('/submit', (req, res) => {
    username = req.body.name;
    res.redirect('/greet');
});


app.get('/greet', (req, res) => {
    res.send(`
    <html>
    <head>
        <title>Greeting</title>
        <style>
            body{
                height:100vh;
                margin:0;
                display:flex;
                justify-content:center;
                align-items:center;
                font-family:Arial;
            }

            .container{
                text-align:center;
            }
        </style>
    </head>

    <body>

        <div class="container">
            <h1>Hello, ${username}!</h1>
            <a href="/">Go Back</a>
        </div>

    </body>
    </html>
    `);
});

 app.get('/api',(req,res)=>{
    res.json({Message:"HELLO"});
 })

app.listen(port,()=>{
    console.log(`Server Started At Port: ${port}. \n Enter ctrl+c to stop server`);
    console.log(`Name: ${name}.\nBatch: ${batch}.`);
});

