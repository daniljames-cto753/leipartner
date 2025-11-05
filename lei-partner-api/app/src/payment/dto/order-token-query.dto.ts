import { IsJWT, IsNotEmpty } from "class-validator";

export class OrderTokenQueryDto{
    @IsJWT()
    @IsNotEmpty()
    orderToken: string;
}