import 'dotenv/config'
import {Telegraf} from 'telegraf'


const bot = new Telegraf(String(process.env.bot_url))

bot.start((ctx) => {
    ctx.reply("Hello Welcome to Start bot")
})


bot.launch()


process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))