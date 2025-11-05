import { Injectable, UnauthorizedException } from '@nestjs/common';
import { config } from 'dotenv';
import { Strategy } from 'passport-custom';
import { PassportStrategy } from "@nestjs/passport";
config();

@Injectable()
export class PermittedGuard extends PassportStrategy(Strategy, "permitted") {
  constructor(){
    super();
  }
  validate(
    req
  ){
    const paramId = req.params.id;
    const userId = req.user?.id;
    if(userId !== paramId){
        return false;
    }

    return req.user;
  }
}
