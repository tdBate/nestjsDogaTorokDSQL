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

    //nev
    const nevRegex = /[a-zA-z ]+/;
    if (!nevRegex.test(body.nev)) {
      return {
        hiba: "Nem helyes a név",
        data: szabadsagok
      }
    }

    //datek
    try {
      if (new Date(body.kezdoDatum) > new Date(body.vegDatum)) {
        return {
          hiba: "A kezdő dátum nem lehet később mint a végső",
          data: szabadsagok
        }
      }} 
      catch (_) {
        return {
          hiba: "A dátum nem valid formátumú",
          data: szabadsagok
        }
      }

    //fizetett
    const fizetettRegex = /^on$|^off$/;
    if (!nevRegex.test(body.nev)) {
      return {
        hiba: "Nem helyes a fizetett mező",
        data: szabadsagok
      }
    }

    //alkalmazott azonosító
    const alkalmazottIdRegex = /^[A-Z]{3,3}-[1-9]{3,3}$/;
    if (!alkalmazottIdRegex.test(body.azonosito)) {
      return {
        hiba: "Nem helyes az alkalmazott azonosító",
        data: szabadsagok
      }
    }

    //indoklas
    const indoklasRegex = /.{30,}/;
    if (!indoklasRegex.test(body.indoklas)) {
      return {
        hiba: "Az indoklásnak minimum 30 karakternek kell lennie",
        data: szabadsagok
      }
    }
    
    const newSzabadsag: Szabadsag = {
      id: 2,
      nev: body.nev,
      kezdoDatum: new Date(body.kezdoDatum),
      vegDatum: new Date(body.vegDatum),
      fizetett: body.fizetett == "on" ? 1 : 0,
      azonosito: body.azonosito,
      indoklas: body.indoklas,
    }

    await postSzabadsag(newSzabadsag);

    return {
      data: szabadsagok
    }
  }
}
