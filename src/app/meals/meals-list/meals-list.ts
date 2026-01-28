import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MealService } from '../../core/services/meal.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { CookingTimeEstimator } from '../../shared/utils/cooking-time.util';

@Component({
  selector: 'app-meals-list',
  templateUrl: './meals-list.html',
  styleUrls: ['./meals-list.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class MealsListComponent implements OnInit {
  categories: string[] = [];
  selectedCategory: string = '';
  searchQuery: string = '';
  pagedMeals: any[] = [];
  allMeals: any[] = [];
  currentPage: number = 1;
  totalPages: number = 1;
  isLoading: boolean = false;
  sortOrder: string = 'name-asc';

  constructor(
    private mealService: MealService,
    public favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.searchMeals();
  }

  loadCategories(): void {
    this.mealService.getCategories().subscribe((res: any) => {
      this.categories = res.categories ? res.categories.map((cat: any) => cat.strCategory) : [];
      // Add "All" at the beginning
      this.categories = ['All', ...this.categories];
      if (this.categories.length > 0) {
        this.selectedCategory = 'All';
        this.selectCategory(this.selectedCategory);
      }
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.searchQuery = ''; // Clear search when changing category
    this.currentPage = 1;
    this.searchMeals();
  }

  searchMeals(): void {
    this.isLoading = true;
    if (this.searchQuery) {
      // Search by query
      this.mealService.searchMeals(this.searchQuery).subscribe({
        next: (res: any) => {
          const meals = res.meals || [];
          this.allMeals = meals;
          this.totalPages = Math.max(1, Math.ceil(meals.length / 10));
          this.goToPage(1);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error searching meals:', err);
          this.isLoading = false;
        }
      });
    } else if (this.selectedCategory === 'All') {
      // Load all meals
      this.mealService.getAllMeals().subscribe({
        next: (res: any) => {
          const meals = res.meals || [];
          this.allMeals = meals;
          this.totalPages = Math.max(1, Math.ceil(meals.length / 10));
          this.goToPage(1);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading all meals:', err);
          this.isLoading = false;
        }
      });
    } else {
      // Load by category
      this.mealService.getMealsByCategory(this.selectedCategory).subscribe({
        next: (res: any) => {
          const meals = res.meals || [];
          this.allMeals = meals;
          this.totalPages = Math.max(1, Math.ceil(meals.length / 10));
          this.goToPage(1);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading meals:', err);
          this.isLoading = false;
        }
      });
    }
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    const start = (page - 1) * 10;
    const end = start + 10;
    this.pagedMeals = this.allMeals.slice(start, end);
  }

  applySort(): void {
    switch (this.sortOrder) {
      case 'name-asc':
        this.allMeals.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
        break;
      case 'name-desc':
        this.allMeals.sort((a, b) => b.strMeal.localeCompare(a.strMeal));
        break;
      case 'newest':
        // Reverse the array to show newest first
        this.allMeals.reverse();
        break;
    }
    this.goToPage(1);
  }

  openMeal(idMeal: string): void {
    this.router.navigate(['/meals', idMeal]);
  }

  isFavorite(meal: any): boolean {
    return this.favoritesService.isFavorite(meal.idMeal);
  }

  toggleFavorite(meal: any): void {
    if (this.isFavorite(meal)) {
      this.favoritesService.removeFavorite(meal.idMeal);
    } else {
      this.favoritesService.addFavorite(meal.idMeal);
    }
  }

  getEstimatedTime(meal: any): string {
    // For meal list, we use simplified estimation based on category
    const quickCategories = ['Dessert', 'Side', 'Breakfast'];
    const slowCategories = ['Lamb', 'Pork', 'Beef'];
    
    if (quickCategories.includes(meal.strCategory)) {
      return '20-30 mins';
    } else if (slowCategories.includes(meal.strCategory)) {
      return '45-60 mins';
    } else {
      return '30-45 mins';
    }
  }
}
