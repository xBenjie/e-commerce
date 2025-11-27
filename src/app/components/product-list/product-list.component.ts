import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  searchQuery = '';
  selectedCategory = '';
  isLoading = false;
  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit() {
    this.products = this.productService.getProducts();
    this.filteredProducts = this.products;
    this.categories = this.productService.getCategories();

    // Setup debounced search
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.isLoading = true;
      setTimeout(() => {
        this.applyFilters();
        this.isLoading = false;
      }, 100);
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch() {
    this.searchSubject.next(this.searchQuery);
  }

  onCategoryChange() {
    this.isLoading = true;
    setTimeout(() => {
      this.applyFilters();
      this.isLoading = false;
    }, 100);
  }

  private applyFilters() {
    let filtered = [...this.products];

    // Apply search filter
    if (this.searchQuery && this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (this.selectedCategory && this.selectedCategory.trim()) {
      filtered = filtered.filter(product =>
        product.category.toLowerCase() === this.selectedCategory.toLowerCase()
      );
    }

    this.filteredProducts = filtered;
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  onImageError(event: any) {
    event.target.src = 'https://via.placeholder.com/300x200/f8f9fa/6c757d?text=No+Image';
  }

  trackByProduct(index: number, product: Product): number {
    return product.id;
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.applyFilters();
  }

  getCategoryIcon(category: string): string {
    switch (category.toLowerCase()) {
      case 'electronics':
        return '📱';
      case 'accessories':
        return '⌚';
      case 'clothing':
        return '👕';
      case 'books':
        return '📚';
      case 'home':
        return '🏠';
      case 'sports':
        return '⚽';
      default:
        return '📦';
    }
  }


}
