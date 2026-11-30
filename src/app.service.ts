import { Injectable } from '@nestjs/common';
import mysql from "mysql2";

const mysqlConnection = mysql.createPool({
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