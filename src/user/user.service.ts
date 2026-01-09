import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
    constructor(private readonly helloService: HelloService) { }

    // Sample users data
    private users = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'OMikunle IBRAHEEM', email: 'omikunle@mail.com' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
    ];

    /**
     * Get all users
     */
    getAllUsers() {
        return this.users;
    }

    getUserById(id: number) {
    return this.users.find(user => user.id === id);
  }

  getWelcomeMessage(userId : number){
  const user = this.getUserById(userId)

  if(!user){
    return 'User not found!'
  }


  return this.helloService.getHelloWithName(user?.name)
}

    
}
