export interface Szabadsag {
    id: number,
    nev: string,
    kezdoDatum: Date,
    vegDatum: Date,
    fizetett: number,
    azonosito: string,
    indoklas: string
}

export interface SzabadsagDto {
    id: string,
    nev: string,
    kezdoDatum: string,
    vegDatum: string,
    fizetett: string,
    azonosito: string,
    indoklas: string
}