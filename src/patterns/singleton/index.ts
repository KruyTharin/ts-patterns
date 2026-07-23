type Connection = {
  url: string;
  status: string;
};

/**
 * Singleton Pattern
 *
 * Ensures only one instance of a class exists throughout your application.
 * When to use
 * @example database, configuration, logging, cache
 */
class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connection: Connection | null = null;
  private isConnected = false;

  private constructor() {}

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  public async connect(connectionString: string): Promise<void> {
    if (!this.isConnected) {
      await new Promise((res) => setTimeout(res, 100));

      this.connection = { url: connectionString, status: "connected" };
      this.isConnected = true;

      console.log("Database connected");
    }
  }

  public async query(sql: string): Promise<unknown[]> {
    if (!this.isConnected || !this.connection) {
      throw new Error("Database not connected");
    }

    console.log(`Querying ${this.connection.url}: ${sql}`);
    return [];
  }
}

class OrderRepository {
  private db = DatabaseConnection.getInstance();

  async findAll() {
    return this.db.query("SELECT * FROM ORDERS");
  }
}

class OrderService {
  private orderRepository = new OrderRepository();

  async getOrders() {
    return this.orderRepository.findAll();
  }
}

async function bootstrap() {
  const db = DatabaseConnection.getInstance();
  await db.connect("postgres://localhost");

  const orderService = new OrderService();
  const orders = await orderService.getOrders();

  console.log(orders);
}

bootstrap();
