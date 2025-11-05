import { Between } from "typeorm";

export const BetweenDates = (from: Date | string, to: Date | string) =>{
    if(!from) return undefined;
    if(!to) return Between(new Date(from), new Date());
    return Between(new Date(from), new Date(to));
}