/**
 * Estimate cooking time based on recipe complexity
 * Since TheMealDB API doesn't provide cooking time,
 * we estimate based on instruction length and ingredients
 */
export class CookingTimeEstimator {
  
  static estimateTime(meal: any): { prep: number; cook: number; total: number } {
    const instructions = meal.strInstructions || '';
    const instructionLength = instructions.length;
    
    // Count ingredients
    let ingredientCount = 0;
    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim()) {
        ingredientCount++;
      }
    }
    
    // Estimate prep time (5-30 mins based on ingredients)
    let prepTime = Math.min(30, Math.max(5, ingredientCount * 2));
    
    // Estimate cook time based on instruction complexity
    let cookTime = 15; // Base cooking time
    
    // Adjust based on instruction keywords
    const quickKeywords = ['microwave', 'mix', 'toss', 'combine', 'blend'];
    const slowKeywords = ['bake', 'roast', 'simmer', 'braise', 'marinate', 'refrigerate', 'chill', 'overnight'];
    const mediumKeywords = ['fry', 'sauté', 'grill', 'boil', 'steam'];
    
    const lowerInstructions = instructions.toLowerCase();
    
    if (slowKeywords.some(keyword => lowerInstructions.includes(keyword))) {
      cookTime = Math.max(45, instructionLength / 20);
    } else if (mediumKeywords.some(keyword => lowerInstructions.includes(keyword))) {
      cookTime = Math.max(20, instructionLength / 30);
    } else if (quickKeywords.some(keyword => lowerInstructions.includes(keyword))) {
      cookTime = Math.max(10, instructionLength / 50);
    } else {
      cookTime = Math.max(15, instructionLength / 25);
    }
    
    // Round to nearest 5
    prepTime = Math.round(prepTime / 5) * 5;
    cookTime = Math.round(cookTime / 5) * 5;
    
    return {
      prep: prepTime,
      cook: cookTime,
      total: prepTime + cookTime
    };
  }
  
  static formatTime(minutes: number): string {
    if (minutes < 60) {
      return `${minutes} mins`;
    } else {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
  }
}
