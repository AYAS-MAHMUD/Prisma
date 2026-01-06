import express from 'express';

import {prisma} from './prisma'


const app = express();

app.get('/', async (req, res) => {
    const users = await prisma.user.findMany();
    res.send('hello woasdfasdfrld');
});


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
