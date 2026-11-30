import { Body, Controller, Get, Post, Render } from '@nestjs/common';
import { AppService, getSzabadsagok, postSzabadsag } from './app.service.js';
import type { Szabadsag, SzabadsagDto } from './models.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  @Render('index')
  async getHello() {
    const szabadsagok = await getSzabadsagok();

    return {
      data: szabadsagok
    }
  }

  @Post()
  @Render("index")
  async postIndex(@Body() body: SzabadsagDto) {
    console.log(body)
    const szabadsagok = await getSzabadsagok();

    const newSzabadsag: Szabadsag = {
      id: 2,
      nev: body.nev,
      kezdoDatum: new Date(body.kezdoDatum),
      vegDatum: new Date(body.vegDatum),
      fizetett: body.fizetett=="on"?1:0,
      azonosito: body.azonosito,
      indoklas: body.indoklas,
    }

    await postSzabadsag(newSzabadsag);

    return {
      data: szabadsagok
    }
  }
}
