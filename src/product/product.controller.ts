import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
    constructor(private productService: ProductService) {}
    
    // URL: GET /products/abc123?reviews=true

    @Get(':id')
    getProduct(
        @Param('id') id: string,
        @Query('reviews') includeReviews?: string
    ) {
        const withReviews = includeReviews === 'true';
        return this.productService.getProduct(id, withReviews);
    }
}
