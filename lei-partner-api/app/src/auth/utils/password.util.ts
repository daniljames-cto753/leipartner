import * as generator from 'generate-password';
import * as bcrypt from 'bcryptjs';


export function generatePassword(){
    return generator.generate({
        length: 8,
        numbers: true
      })
}

export async function hashPassword(password: string){
    return await bcrypt.hash(password, 10);
}

export async function comparePassword(password:string, hash:string){
    return await bcrypt.compare(password, hash);
}