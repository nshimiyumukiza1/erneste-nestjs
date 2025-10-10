import { Controller ,Post,Body} from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create.user.dto";

@Controller("users")
export class UserController{
    constructor(
        private readonly userService:UserService
    ){}
  
    @Post("/user")
    async createUser(@Body() body:CreateUserDto.InputUser):Promise<CreateUserDto.OutputUser>{
       const user = await this.userService.SignUp(body)
       return user
    }

}