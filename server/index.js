const express = require('express')
const app = express()
const mysql = require('mysql')
const cors = require('cors')
const PORT = 3001

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
    host: 'localhost',       // or 'localhost'
    user: 'root',
    password: 'password',
    database: 'PasswordManager',
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.log("MySQL connection error:", err);
    } else {
        console.log("MySQL connected successfully!");
    }
})

app.post("/addPassword", (req, res) => {
   const {password, title} = req.body

   db.query("INSERT INTO PASSWORDS (password, title) VALUES (?,?)", [
    password,
     title,
    ], (err, result) => {
        if (err) {
            console.log(err);
        } else {
            res.send("success");
        }
    });
});

app.listen(PORT, ()=>{
    console.log(`server is running at  port ${PORT}`);
});

// app.get('/', (req, res) => {
    
//     res.send("Hello world")
// })  