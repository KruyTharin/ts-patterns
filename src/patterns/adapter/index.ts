interface SocialMediaPost {
  title: string;
  content: string;
  imageUrl?: string;
  tags: string[];
}

interface SocialMediaAdapter {
  publishPost(post: SocialMediaPost): Promise<PublishResult>;
  getAnalytics(postId: string): Promise<PostAnalytics>;
}

interface PublishResult {
  success: boolean;
  postId: string;
  publishedAt: Date;
  error?: any;
}

interface PostAnalytics {
  views: number;
  likes: number;
  shares: number;
  comments: number;
}

// Third-party Twitter API (different interface)
class TwitterAPI {
  async tweet(
    text: string,
    media?: string[],
  ): Promise<{ id: string; created_at: string }> {
    // processing tweet
    return { id: `tweet_${Date.now()}`, created_at: new Date().toISOString() };
  }

  async getTweetStats(
    tweetId: string,
  ): Promise<{ retweets: number; favorites: number; replies: number }> {
    return {
      retweets: Math.floor(Math.random() * 100),
      favorites: Math.floor(Math.random() * 500),
      replies: Math.floor(Math.random() * 50),
    };
  }
}

/**
 * Adapter Pattern
 *
 * Allow incompatible interfaces to work together, It's like a universal plug adaper that lets you use US devices in Europen outlets.
 * When to use it
 * @example Third-Party API, Legacy, Data format, Cross-Platform
 */
class TwitterAdapter implements SocialMediaAdapter {
  private twitterAPI = new TwitterAPI();
  async publishPost(post: SocialMediaPost): Promise<PublishResult> {
    try {
      // Convert our format to Twitter's format
      const tweetText = `${post.title}\n\n${post.content}\n\n${post.tags.map((tag) => `#${tag}`).join(" ")}`;
      const media = post.imageUrl ? [post.imageUrl] : undefined;

      const result = await this.twitterAPI.tweet(tweetText, media);

      // Convert Twitter's response to our format
      return {
        success: true,
        postId: result.id,
        publishedAt: new Date(result.created_at),
      };
    } catch (error) {
      return {
        success: false,
        postId: "",
        publishedAt: new Date(),
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async getAnalytics(postId: string): Promise<PostAnalytics> {
    const stats = await this.twitterAPI.getTweetStats(postId);

    // Convert Twitter stats to our format
    return {
      views: stats.retweets * 10, // Estimate views
      likes: stats.favorites,
      shares: stats.retweets,
      comments: stats.replies,
    };
  }
}

// Usage - Same interface for all social media platforms
class SocialMediaManager {
  private adapters: Map<string, SocialMediaAdapter> = new Map();

  addPlatform(platform: string, adapter: SocialMediaAdapter): void {
    this.adapters.set(platform, adapter);
  }

  async publishToAll(
    post: SocialMediaPost,
  ): Promise<Map<string, PublishResult>> {
    const results = new Map<string, PublishResult>();

    for (const [platform, adapter] of this.adapters) {
      const result = await adapter.publishPost(post);
      results.set(platform, result);
    }

    return results;
  }
}
