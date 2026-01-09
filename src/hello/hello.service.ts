import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {
    getHello(): string {
        return "My name is omikunle"
    }

    // New method returning information about Tinubu
    getTinubuInfo(): { name: string; role: string; country: string } {
        return {
            name: 'Bola Ahmed Tinubu',
            role: 'President of Nigeria',
            country: 'Nigeria'
        };
    }


    // NEW: Service method that uses parameters
    getUserInfo(userId: number, format: string = 'detailed'): object {
        // Sample user data (in real app, this would come from a database)
        const users = {
            1: { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
            2: { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
            3: { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' }
        };

        const user = users[userId];

        if (!user) {
            return { error: 'User not found', userId };
        }

        // Format the response based on the parameter
        if (format === 'minimal') {
            return { id: user.id, name: user.name };
        }

        // Default detailed format
        return user;
    }
    getHelloWithName(name: string): string {
        return `Hello ${name}!`;
    }
}
