import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MealService } from '../core/services/meal.service';
import { FavoritesService } from '../core/services/favorites.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent implements OnInit {
  featuredMeals: any[] = [];
  isLoading: boolean = true;
  mealOfTheDay: any = null;
  mealOfTheDayLoading: boolean = true;

  constructor(private mealService: MealService, public favoritesService: FavoritesService) {}

  ngOnInit() {
    this.loadMealOfTheDay();
    this.loadFeaturedMeals();
  }

  loadMealOfTheDay() {
    this.mealOfTheDayLoading = true;
    const today = new Date().toDateString();
    const cachedMeal = localStorage.getItem('mealOfTheDay');
    const cachedDate = localStorage.getItem('mealOfTheDayDate');

    // Check if we have today's meal cached
    if (cachedMeal && cachedDate === today) {
      this.mealOfTheDay = JSON.parse(cachedMeal);
      this.mealOfTheDayLoading = false;
    } else {
      // Fetch new meal of the day
      this.mealService.getRandomMeal().subscribe({
        next: (res: any) => {
          if (res.meals && res.meals.length > 0) {
            this.mealOfTheDay = res.meals[0];
            // Cache for today
            localStorage.setItem('mealOfTheDay', JSON.stringify(this.mealOfTheDay));
            localStorage.setItem('mealOfTheDayDate', today);
          }
          this.mealOfTheDayLoading = false;
        },
        error: (err) => {
          console.error('Error loading meal of the day:', err);
          this.mealOfTheDayLoading = false;
        }
      });
    }
  }

  loadFeaturedMeals() {
    this.isLoading = true;
    // Load featured meals (first 6 meals from Beef category for demo)
    this.mealService.getMealsByCategory('Beef').subscribe({
      next: (res: any) => {
        this.featuredMeals = (res.meals || []).slice(0, 6);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading featured meals:', err);
        this.isLoading = false;
      }
    });
  }

  refreshMealOfTheDay() {
    this.mealOfTheDayLoading = true;
    this.mealService.getRandomMeal().subscribe({
      next: (res: any) => {
        if (res.meals && res.meals.length > 0) {
          this.mealOfTheDay = res.meals[0];
          const today = new Date().toDateString();
          localStorage.setItem('mealOfTheDay', JSON.stringify(this.mealOfTheDay));
          localStorage.setItem('mealOfTheDayDate', today);
        }
        this.mealOfTheDayLoading = false;
      },
      error: (err) => {
        console.error('Error refreshing meal of the day:', err);
        this.mealOfTheDayLoading = false;
      }
    });
  }

  isFavorite(meal: any): boolean {
    return this.favoritesService.isFavorite(meal.idMeal);
  }

  toggleFavorite(meal: any) {
    if (this.isFavorite(meal)) {
      this.favoritesService.removeFavorite(meal.idMeal);
    } else {
      this.favoritesService.addFavorite(meal.idMeal);
    }
  }
}
