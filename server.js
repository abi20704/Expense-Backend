const express = require('express');
const app = express();
const mongoose = require('mongoose')
const cors = require('cors')
const PORT = 3000;
app.use(cors());
app.use(express.json())
const mongo_URI = 'mongodb+srv://abiramiraj20704:pmCvOCHCQWc6FLDM@cluster0.vwm7dvx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
// const mongo_URI = 'mongodb://localhost:27017/expensedb'
// pmCvOCHCQWc6FLDM
const connectDb = async() => {
    try {
        await mongoose.connect(mongo_URI);
        console.log('connected to MongoDB ');
    } catch (err) {
        console.error('Error connecting to MongoDB', err)
        process.exit(1);
    }
};
const expenseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    }
});
const Expense = mongoose.model('expense', expenseSchema);
app.post('/expenses', async(req, res) => {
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
app.get('/expenses', async(req, res) => {
    try {
        const expense = await Expense.find();
        res.json(expense);
    } catch (error) {
        console.log('Error fetching expenses:', error);


        res.status(500).json({ error: "Internal server error" })
    }
})
app.delete('/expenses/:id', async(req, res) => {
    try {

        const deleteExpenses = await Expense.findByIdAndDelete(req.params.id)
        if (deleteExpenses) {
            return res.status(404).json({ error: "Expenses not found" })
        }
        res.json({ message: "Deleted successfully" })
    } catch (error) {
        console.log("Error deleting expenses:", error)
        res.status(505).json({
            error: "Failed to delete expense"
        })
    }
});
app.put('/expenses/:id', async(req, res) => {
    try {

        const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, {
            new: true
        })
        if (!updated) {
            return res.status(404).json({ error: "Expenses not found" })
        } else {
            res.json(updated)
        }


    } catch (error) {
        console.log("Error edit expenses:", error)
        res.status(505).json({
            error: "Failed to edit expense"
        })
    }
});
connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on http://localhost:${PORT}`);
    })
})