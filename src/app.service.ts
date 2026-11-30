import { Injectable } from '@nestjs/common';
import mysql from "mysql2/promise";
import { Szabadsag } from './models.js';

const mysqlConnection = await mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'szabadsagok13e',
});

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}

export async function getSzabadsagok() {
  const [results] = await mysqlConnection.execute("SELECT * FROM igenyles");

  return results as Szabadsag[];
}

export async function postSzabadsag(item: Szabadsag) {
  const [results] = await mysqlConnection.execute(
    "INSERT INTO `igenyles` (`id`, `nev`, `kezdoDatum`, `vegDatum`, `fizetett`, `azonosito`, `indoklas`) VALUES (?,?,?,?,?,?,?)",
    [await getNextId(),item.nev, item.kezdoDatum, item.vegDatum, item.fizetett, item.azonosito, item.indoklas]
  );
}

async function getNextId() {
  const [results] = await mysqlConnection.execute("SELECT * FROM igenyles ORDER BY id DESC LIMIT 1");

  return (results as Szabadsag[])[0].id+1;
}