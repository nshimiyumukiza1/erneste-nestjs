import {IsEmail,IsNotEmpty,IsStrongPassword} from "class-validator"

export namespace CreateUserDto{

    export class InputUser{
       id:string
       
       @IsNotEmpty()
       names:string
       
       @IsNotEmpty()
       @IsEmail()
       email:string
       
       @IsNotEmpty()
       @IsStrongPassword()
       password:string
    }

    export class OutputUser{
        names:string
        email:string
    }

}