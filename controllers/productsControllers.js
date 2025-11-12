import { getDBConnection } from "../db/db.js"

export async function getGenres(req, res){
    try {
        const db = await getDBConnection()

        const categoryRows = await db.all("SELECT DISTINCT category FROM products")
        const categories = categoryRows.map(row => row.category)
        res.json(categories)
    } catch(err) {
        res.status(500).json("Failed to fetch categories", err.message)
    }
}


export async function getProducts(req, res){
    try {
        const db = await getDBConnection()
        
        let query = "SELECT * FROM products"
        let params = []

        const {genre, search} = req.query

        if (genre) {
            query += ' WHERE category = ?'
            params.push(genre)
        } else if (search) {
            query += ' WHERE category LIKE ? OR name LIKE ?'
            const searchPattern = `%${search}%`
            params.push(searchPattern, searchPattern)
        }

        const products = await db.all(query, params)

        res.json(products)
    }
    catch(err) {
        res.status(500).json({error: 'Failed to fetch products', details: err.message})
    }
}