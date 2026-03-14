const express = require("express")
const axios = require("axios")
const path = require("path")

const app = express()

const PORT = 3000
const PRIVATE_API = "https://api-self-eight-95.vercel.app/api/search-all"

// serve frontend
app.use(express.static(path.join(__dirname, "public")))

// proxy endpoint
app.get("/api/search", async (req, res) => {
    try {

        const q = req.query.q || "idor"

        const response = await axios.get(PRIVATE_API, {
            params: { q }
        })

        res.json(response.data)

    } catch (err) {

        res.status(500).json({
            error: "API error"
        })

    }
})

app.listen(PORT, () => {
    console.log("Server running http://localhost:" + PORT)
})