import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { Telegraf, Markup } from "telegraf";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

  
if (!process.env.BOT_TOKEN) {
    console.log("BOT_TOKEN topilmadi! .env ni tekshiring");
    process.exit(1);
}

const bot = new Telegraf(process.env.BOT_TOKEN);


app.get("/", (req, res) => {
    res.send("Online Shop API ishlayapti!");
});


bot.start((ctx) => {
    ctx.reply(
        "🛍️ Assalomu alaykum! Online magazinimizga xush kelibsiz!",
        Markup.keyboard([
            ["🛒 Mahsulotlar", "🧺 Korzina"],
            ["📦 Buyurtmalarim", "☎️ Aloqa"]
        ]).resize()
    );
});

bot.hears("🛒 Mahsulotlar", (ctx) => {
    ctx.reply("🛍️ Mahsulotlar bo'limiga xush kelibsiz!");
});


bot.hears("🧺 Korzina", (ctx) => {
    ctx.reply("🧺 Sizning korzinangiz hozircha bo'sh!");
});


bot.hears("📦 Buyurtmalarim", (ctx) => {
    ctx.reply("📦 Sizda hozircha buyurtmalar yo'q!");
});


bot.hears("☎️ Aloqa", (ctx) => {
    ctx.reply("☎️ Admin bilan bog'lanish: @admin_username");
});


bot.catch((err, ctx) => {
    console.error("Telegram bot xatoligi:", err);
});


const startServer = async () => {

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server ${PORT} portda ishlayapti`);
    });

    
    try {
        await bot.launch();
        console.log("Telegram bot ishlayapti!");
    } catch (error) {
        console.log("Bot xatoligi:", error.message);
    }

  
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI topilmadi!");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected!");

    } catch (error) {
        console.log("MongoDB xatoligi:", error.message);
    }
};

startServer();


process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
