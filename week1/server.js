// 1. Import Express
const express = require('express');
const app = express();
const port = 3000; // พอรต์ ทีÉเซิรฟ์ เวอรจ์ะรนั
let index = 0;
const users = [];

// Ś. เปิดใชง้าน Middleware เพืÉออ่าน JSON
app.use(express.json());

// ś. สรา้ง Route พÊืนฐาน (GET)
app.get('/', (req, res) => {
    res.send('Welcome to my API!');
   });

   // Ŝ. สรา้ง Route ทÉีส่งกลบัขอ้มูล JSON (GET)
   app.get('/api/data', (req, res) => {
    const responseData = {
    message: 'This is a JSON response!',
    items: ['CSI', 'CPE', 'ICT'],
    timestamp: new Date()
    };
   res.json(responseData); // ส่งกลบัเป็น JSON
   });

// สรา้ง Route สาํ หรบั POST
app.post('/api/users', (req, res) => {
    const userData = req.body; // ขอ้มูลทีÉส่งมาจาก Client
     if (!userData.name || !userData.email) {
     return res.status(400).json({ error: 'Name and email are required!' });
     }
    // ส่งกลับขอ้มูลผูใ้ชท้ ีÉสรา้ง (สมมติ)
     const newUser = {
     id: Date.now(),
     name: userData.name,
     email: userData.email
     };
     users[index] = newUser;
     index++;
     res.status(201).json({
     message: 'User created successfully!',
     user: newUser
     });
    });

    //Get all users
       app.get('/api/users', (req, res) => {
        res.json({
           message: 'display All User From API Express Server',
           user: users
        });
     });

    //Get user of index or id

    //delete all users

    //delete  user from (index)

   // ŝ. เริÉมตน้ เซิรฟ์ เวอร์
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
   });