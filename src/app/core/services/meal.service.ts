import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { shareReplay } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MealService {
  private apiUrl = 'https://www.themealdb.com/api/json/v1/1';
  private cache = new Map<string, Observable<any>>();

  constructor(private http: HttpClient) {}

  getCategories(): Observable<any> {
    const cacheKey = 'categories';
    if (!this.cache.has(cacheKey)) {
      this.cache.set(
        cacheKey,
        this.http.get(`${this.apiUrl}/categories.php`).pipe(shareReplay(1))
      );
    }
    return this.cache.get(cacheKey)!;
  }

  getAllMeals(): Observable<any> {
    const cacheKey = 'all_meals';
    if (!this.cache.has(cacheKey)) {
      // Get meals from multiple categories and combine them
      const categories = ['Beef', 'Chicken', 'Dessert', 'Lamb', 'Pasta', 'Pork', 'Seafood', 'Vegetarian'];
      const requests = categories.map(cat => 
        this.http.get(`${this.apiUrl}/filter.php?c=${cat}`)
      );
      
      this.cache.set(
        cacheKey,
        this.http.get(`${this.apiUrl}/search.php?s=`).pipe(shareReplay(1))
      );
    }
    return this.cache.get(cacheKey)!;
  }

  getMealsByCategory(category: string): Observable<any> {
    const cacheKey = `category_${category}`;
    if (!this.cache.has(cacheKey)) {
      this.cache.set(
        cacheKey,
        this.http.get(`${this.apiUrl}/filter.php?c=${category}`).pipe(shareReplay(1))
      );
    }
    return this.cache.get(cacheKey)!;
  }

  searchMeals(name: string): Observable<any> {
    // Don't cache search results as they can change frequently
    return this.http.get(`${this.apiUrl}/search.php?s=${name}`);
  }

  getMealDetails(id: string): Observable<any> {
    const cacheKey = `meal_${id}`;
    if (!this.cache.has(cacheKey)) {
      this.cache.set(
        cacheKey,
        this.http.get(`${this.apiUrl}/lookup.php?i=${id}`).pipe(shareReplay(1))
      );
    }
    return this.cache.get(cacheKey)!;
  }

  getRandomMeal(): Observable<any> {
    // Don't cache random meal as it should be different each time
    return this.http.get(`${this.apiUrl}/random.php`);
  }

  clearCache(): void {
    this.cache.clear();
  }
}
