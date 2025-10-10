import { Injectable,HttpException, HttpStatus } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import { CreateUserDto } from "./dto/create.user.dto";

@Injectable()
export class UserService{
    constructor(
        @InjectRepository(User)
        private readonly userRepository:Repository<User>
    ){}

    async SignUp(body:CreateUserDto.InputUser):Promise<CreateUserDto.OutputUser>{
        const user = await this.userRepository.create(body)
        if(!user){
            throw new HttpException("USER NOT CREATED",HttpStatus.BAD_REQUEST)
        }

      return user
    }
}