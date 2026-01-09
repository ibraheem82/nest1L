import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
     getProduct(productId: string, includeReviews: boolean = false) {
        // In real app: fetch from database
        const product = {
            id: productId,
            name: 'Smartphone',
            price: 699.99,
            category: 'Electronics'
        };
        
        if (includeReviews) {
            product['reviews'] = [
                { rating: 5, comment: 'Excellent!' },
                { rating: 4, comment: 'Good value' }
            ];
        }
        
        return product;
    }
}
