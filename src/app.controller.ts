import { Controller, Get, Render } from '@nestjs/common';
import { AppService, getSzabadsagok } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  async getHello() {
    const szabadsagok = await getSzabadsagok();

    return {
      data: szabadsagok
    }
  }
}
