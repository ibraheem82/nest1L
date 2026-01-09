import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    getAllUsers() {
        return this.userService.getAllUsers();
    }

    @Get(':id')

    /*
        ParseIntPipe: This is a built-in NestJS Pipe. Its job is to:

Transform: Convert the incoming string from the URL (e.g., "45") into a JavaScript number (45).

Validate: If the user provides something that isn't a number (e.g., example.com/users/abc), the pipe will automatically throw a 400 Bad Request error before the function even runs.
    */
    getUserById(@Param('id', ParseIntPipe) id: number) {
        return this.userService.getUserById(id)
    }
    
    @Get(':id/welcome')
    getWelcomeMessage(@Param('id', ParseIntPipe) id: number) {
        return this.userService.getWelcomeMessage(id)
    }

}
