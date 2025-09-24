/* eslint-disable prettier/prettier */
import { Controller, Get } from '@nestjs/common';

@Controller('user')//decorator
export class UserController {
    @Get()
    getUser():string{
        return "user data from user controller ";
    }
}
