require("dotenv").config()
const express = require("express")
const fs = require("fs")

const app = express()

app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }))

// helper function (safe read)
function readData() {
    try {
        return JSON.parse(fs.readFileSync("data.json", "utf-8"))
    } catch {
        return []
    }
}

// helper function (write)
function writeData(data) {
    fs.writeFileSync("data.json", JSON.stringify(data, null, 2))
}

// signup
app.post("/signup", (req, res) => {
    let { name, email, password } = req.body

    email = email.toLowerCase().trim()

    const data = readData()

    console.log("DATA:", data)
    console.log("EMAIL:", email)

    const userExists = data.find(u => u.email === email)

    if (userExists) {
        return res.redirect("/?msg=user_exists")
    }

    data.push({ name, email, password })
    writeData(data)

    res.redirect("/?msg=signup_success")
})

// login
app.post("/login", (req, res) => {
    let { email, password } = req.body

    email = email.toLowerCase().trim()

    const data = readData()

    const user = data.find(
        u => u.email === email && u.password === password
    )

    if (user) {
        res.redirect("/?msg=login_success")
    } else {
        res.redirect("/?msg=login_failed")
    }
})
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})