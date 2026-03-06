const express = require("express")
const mongoose = require("mongoose")

const app = express()

app.use(express.json())

mongoose.connect("mongodb://mongo:27017/mydb")

const Item = mongoose.model("Item", {
    name: String
})

app.get("/", (req, res) => {
    res.send("Node.js + MongoDB Docker App")
})

app.post("/add", async (req, res) => {

    const item = new Item({
        name: req.body.name
    })

    await item.save()

    res.send("Item saved")
})

app.get("/items", async (req, res) => {

    const items = await Item.find()

    res.json(items)
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})
