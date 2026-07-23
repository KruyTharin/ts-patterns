// Generic Repository with TypeScript generics
interface Entity {
  id: string | number;
}

interface Repository<T extends Entity> {
  findById(id: T["id"]): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(entity: Omit<T, "id">): Promise<T>;
  update(id: T["id"], updates: Partial<T>): Promise<T | null>;
  delete(id: T["id"]): Promise<boolean>;
}

// Base implementation
abstract class BaseRepository<T extends Entity> implements Repository<T> {
  protected items: Map<T["id"], T> = new Map();
  async findById(id: T["id"]): Promise<T | null> {
    return this.items.get(id) || null;
  }
  async findAll(): Promise<T[]> {
    return Array.from(this.items.values());
  }
  async create(entity: Omit<T, "id">): Promise<T> {
    const id = this.generateId();
    const newEntity = { ...entity, id } as T;
    this.items.set(id, newEntity);
    return newEntity;
  }
  async update(id: T["id"], updates: Partial<T>): Promise<T | null> {
    const existing = this.items.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...updates };
    this.items.set(id, updated);
    return updated;
  }
  async delete(id: T["id"]): Promise<boolean> {
    return this.items.delete(id);
  }
  protected abstract generateId(): T["id"];
}

// Specific implementations
interface User extends Entity {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

interface Product extends Entity {
  id: number;
  name: string;
  price: number;
  category: string;
}

class UserRepository extends BaseRepository<User> {
  protected generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  async findByEmail(email: string): Promise<User | null> {
    const users = await this.findAll();
    return users.find((user) => user.email === email) || null;
  }
  async findByRole(role: User["role"]): Promise<User[]> {
    const users = await this.findAll();
    return users.filter((user) => user.role === role);
  }
}

class ProductRepository extends BaseRepository<Product> {
  protected generateId(): number {
    return Date.now();
  }
  async findByCategory(category: string): Promise<Product[]> {
    const products = await this.findAll();
    return products.filter((product) => product.category === category);
  }
  async findByPriceRange(min: number, max: number): Promise<Product[]> {
    const products = await this.findAll();
    return products.filter(
      (product) => product.price >= min && product.price <= max,
    );
  }
}
