const express = require('express')
const app = express()
const mongoose = require('mongoose')
const PORT = 3000
app.use(express.json())
const mongo_URI = 'mongodb://localhost:27017/stddb'

const connectDb = async() => {
    try {
        await mongoose.connect(mongo_URI);
        console.log('connected to MongoDB ');
    } catch (error) {
        console.error('Error connecting to MongoDB', error)
        process.exit(1);
    }
};

const expenseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    }
});
const Expense = mongoose.model('expense', expenseSchema);
app.post('/stdexpenses', async(req, res) => {
    try {
        const { title, amount } = req.body;
        const expense = new Expense({ title, amount })
        await expense.save()
        res.status(201).json(expense);
    } catch (error) {
        console.error('Error saving expense:', error)
        res.status(500).json({ error: 'Internal server error' })
    }
})
app.get('/stdexpenses', async(req, res) => {
    try {
        const expense = await Expense.find();
        res.json(expense);
    } catch (error) {
        console.log('Error fetching expenses:', error);

        res.status(500).json({ error: "Internal server error" })
    }
})
connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on http://localhost:${PORT}`);
    })
})