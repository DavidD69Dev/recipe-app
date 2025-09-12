import express from "express";
import { ENV } from "./config/env.js";
import { database } from "./config/database.js"
import { favoritesTable } from "./database/schema.js";
import { and, eq } from "drizzle-orm";
import job from "./config/cron.js";

const app = express();
const PORT = ENV.PORT || 5001;

if (ENV.NODE_ENV === "production") job.start()

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({ success: true });
});

app.post("/api/favorites", async (req, res) => {
    try {
        const { userId, recipeId, title, image, cookTime, servings } = req.body ;
        if(!userId || !recipeId || !title ) {
            return res.status(400).json({ error: "Missing required fields" })
        }
     const newFavorite = await database.insert(favoritesTable).values({
            userId,
            recipeId,
            title,
            image,
            cookTime,
            servings
        }).returning();

        res.status(201).json(newFavorite[0]);

    }catch (error) {
        console.log("Error adding favorite", error);
        res.status(500).json({ error: "Something went wrong MotherFucker" });
    }
});

app.get("/api/favorites/:userId", async (req,res) => {
    try {
        const {userId} = req.params;

       const userFavorites = await database.select().from(favoritesTable).where(eq(favoritesTable.userId,userId));

        res.status(200).json(userFavorites)

    }catch (error) {
        console.log("Error fetching the favorite", error)
        res.status(500).json({error: "Someting went wrong MotherFucker3"});
    }
})

app.delete("/api/favorites/:userId/:recipeId", async (req, res) => {
     try {
        const { userId, recipeId } = req.params;

        await database.delete(favoritesTable).where(
            and(eq(favoritesTable.userId, userId), eq(favoritesTable.recipeId, parseInt(recipeId)))
        )
        res.status(201).json({ message: "Favorite removed succesfully" });

    }catch (error) {
        console.log("Error removing a favorite", error);
        res.status(500).json({ error: "Something went wrong MotherFucker2" });
    }
});



app.listen(PORT, () => {
    console.log("Server is listening on PORT:", PORT);
});