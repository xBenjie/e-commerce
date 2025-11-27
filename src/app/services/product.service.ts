import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High-performance laptop for work and gaming',
      price: 999.99,
      imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      category: 'Electronics',
      inStock: true
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Latest smartphone with advanced features',
      price: 699.99,
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      category: 'Electronics',
      inStock: true
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless noise-canceling headphones',
      price: 199.99,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      category: 'Electronics',
      inStock: true
    },
    {
      id: 4,
      name: 'Watch',
      description: 'Stylish smartwatch with fitness tracking',
      price: 299.99,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      category: 'Accessories',
      inStock: false
    },
    {
      id: 5,
      name: 'Tablet',
      description: 'Portable tablet for entertainment and productivity',
      price: 449.99,
      imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      category: 'Electronics',
      inStock: true
    },
    {
      id: 6,
      name: 'Camera',
      description: 'Professional digital camera for photography',
      price: 1299.99,
      imageUrl: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80',
      category: 'Electronics',
      inStock: true
    }
  ];

  private productsSubject = new BehaviorSubject<Product[]>(this.products);
  products$ = this.productsSubject.asObservable();

  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  searchProducts(query: string): Product[] {
    return this.products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(product => product.category === category);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(product => product.category))];
  }
}
