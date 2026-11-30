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