import { Ctx, Start, Update } from 'nestjs-telegraf';
import { Context, Markup } from 'telegraf';

@Update()
export class BotUpdate {
  @Start()
  async onStart(@Ctx() ctx: Context) {
    await ctx.reply(
      'Добро пожаловать. Скоро здесь будет запуск Mini App.',
      Markup.inlineKeyboard([
        [
          Markup.button.webApp(
            'Открыть Mini App',
            'https://9e57-45-94-217-16.ngrok-free.app',
          ),
        ],
      ]),
    );
  }
}
