import { Controller, Get, Param, Query } from '@nestjs/common';
import { HelloService } from './hello.service';


// http://localhost:3000/hello/me
@Controller('hello')
export class HelloController {

    // Constructor: Only for dependency injection
    constructor(private readonly helloService: HelloService){}



        @Get()
        // @Get('me')
        getWelcomeMessage():string{
            return this.helloService.getHello()
        
    }

    @Get('tinubu')  // Creates route: GET /hello/tinubu
    getTinubuInfo() {
        return this.helloService.getTinubuInfo();
    }

    @Get('user/:id')  // :id is a route parameter
    getUserById(@Param('id') id: string) {
        // Convert id to number and call service
        const userId = parseInt(id, 10);
        return this.helloService.getUserInfo(userId);
    }



    // http://localhost:3000/hello/user/1/details?format=detailed
    @Get('user/:id/details')
    getUserDetails(
        @Param('id') id: string,
        @Query('format') format?: string  // format is optional query param
    ) {
        const userId = parseInt(id, 10);
        return this.helloService.getUserInfo(userId, format);
    }
}
