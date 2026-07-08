const cors = require('cors');
const express = require('express');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false}));

const AuthRouter = require('./routes/auth');
app.use('/api', AuthRouter)

const CanRouter = require('./routes//candidate');
app.use('/api', CanRouter)

const judgeRouter = require('./routes/judge');
app.use('/api', judgeRouter)

const ManagerRouter = require('./routes/manager');
app.use('/api', ManagerRouter)

app.listen(process.env.PORT, () => {
    console.log(`Server Run on port ${process.env.PORT}`);
})