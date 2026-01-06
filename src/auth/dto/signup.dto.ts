import { IsString, IsEmail, MinLength } from 'class-validator';

export class SignupDto {
    @IsString()
    fullname: string;

    @IsEmail()
    email: string;

    @MinLength(8)
    password: string;
    
}