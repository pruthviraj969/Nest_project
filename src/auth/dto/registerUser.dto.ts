import { IsEmail, IsString } from 'class-validator'

export class RegisterDto {
    @IsString()
    Fname: string;

    @IsString()
    Lname:string;

    @IsEmail()
    email:string;

    @IsString()
    password: string;
}