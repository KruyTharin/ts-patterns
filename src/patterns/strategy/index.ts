// Content Recommendation Engine
interface Content {
  id: string;
  title: string;
  category: string;
  tags: string[];
  views: number;
  rating: number;
  publishedAt: Date;
}

interface User {
  id: string;
  preferences: string[];
  viewHistory: string[];
}

interface RecommendationStrategy {
  recommend(user: User, availableContent: Content[], limit: number): Content[];
  getStrategyName(): string;
}

class PopularityBasedStrategy implements RecommendationStrategy {
  recommend(user: User, availableContent: Content[], limit: number): Content[] {
    return availableContent
      .sort((a, b) => {
        // Sort by views descending, then by rating
        if (b.views !== a.views) {
          return b.views - a.views;
        }
        return b.rating - a.rating;
      })
      .slice(0, limit);
  }

  getStrategyName(): string {
    return "Popularity-Based";
  }
}

class ContentBasedStrategy implements RecommendationStrategy {
  recommend(user: User, availableContent: Content[], limit: number): Content[] {
    const userPreferences = new Set(user.preferences);
    const viewedContent = new Set(user.viewHistory);

    return availableContent
      .filter((content) => !viewedContent.has(content.id))
      .sort((a, b) => {
        // Score based on tag overlap with user preferences
        const aScore = a.tags.filter((tag) => userPreferences.has(tag)).length;
        const bScore = b.tags.filter((tag) => userPreferences.has(tag)).length;

        if (bScore !== aScore) {
          return bScore - aScore;
        }

        return b.rating - a.rating;
      })
      .slice(0, limit);
  }

  getStrategyName(): string {
    return "Content-Based";
  }
}

class HybridStrategy implements RecommendationStrategy {
  private strategies: RecommendationStrategy[];
  private weights: number[];

  constructor(strategies: RecommendationStrategy[], weights: number[]) {
    this.strategies = strategies;
    this.weights = weights;
  }

  recommend(user: User, availableContent: Content[], limit: number): Content[] {
    const recommendations = new Map<
      string,
      { content: Content; score: number }
    >();

    // Get recommendations from each strategy
    this.strategies.forEach((strategy, index) => {
      const strategyRecs = strategy.recommend(
        user,
        availableContent,
        limit * 2,
      );
      const weight = this.weights[index] || 0;

      strategyRecs.forEach((content, position) => {
        const positionScore =
          (strategyRecs.length - position) / strategyRecs.length;
        const weightedScore = positionScore * weight;

        if (recommendations.has(content.id)) {
          recommendations.get(content.id)!.score += weightedScore;
        } else {
          recommendations.set(content.id, { content, score: weightedScore });
        }
      });
    });

    return Array.from(recommendations.values())
      .sort((a, b) => b.score - a.score)
      .map((item) => item.content)
      .slice(0, limit);
  }

  getStrategyName(): string {
    return "Hybrid Strategy";
  }
}

class RecommendationEngine {
  private strategy: RecommendationStrategy;
  private contentDatabase: Content[] = [];

  constructor(strategy: RecommendationStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: RecommendationStrategy): void {
    this.strategy = strategy;
    console.log(`Switched to ${strategy.getStrategyName()}`);
  }

  getRecommendations(user: User, limit: number = 5): Content[] {
    return this.strategy.recommend(user, this.contentDatabase, limit);
  }

  addContent(content: Content): void {
    this.contentDatabase.push(content);
  }
}

const engine = new RecommendationEngine(new PopularityBasedStrategy());

engine.addContent({
  id: "1",
  title: "TypeScript Best Practices",
  category: "Programming",
  tags: ["typescript", "javascript", "programming"],
  views: 15000,
  rating: 4.8,
  publishedAt: new Date("2024-01-15"),
});

const user: User = {
  id: "user1",
  preferences: ["typescript", "react"],
  viewHistory: [],
};

// Get recommendations with different strategies
console.log("Popular content:", engine.getRecommendations(user, 3));
engine.setStrategy(new ContentBasedStrategy());

console.log("Personalized content:", engine.getRecommendations(user, 3));
engine.setStrategy(
  new HybridStrategy(
    [new PopularityBasedStrategy(), new ContentBasedStrategy()],
    [0.3, 0.7],
  ),
);
console.log("Hybrid recommendations:", engine.getRecommendations(user, 3));
