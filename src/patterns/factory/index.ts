interface PaymentResult {
  success: boolean;
  transactionId?: string;
  status: "SUCCESS" | "FAILED";
  error?: string;
}

interface BasePaymentRequest {
  amount: number;
  currency: string;
  orderId: string;
  customerId: string;
  idempotencyKey: string;
}

interface CreditCardPaymentDetail {
  cardNumber: string;
  cvv: string;
}

interface PayPalPaymentDetail {
  email: string;
  password: string;
}

interface BankTransferDetail {
  iban: string;
}

type PaymentMethod = "credit-card" | "paypal" | "bank-transfer";

type PaymentRequestMap = {
  "credit-card": BasePaymentRequest & {
    details: CreditCardPaymentDetail;
  };
  paypal: BasePaymentRequest & {
    details: PayPalPaymentDetail;
  };
  "bank-transfer": BasePaymentRequest & {
    details: BankTransferDetail;
  };
};

interface PaymentProcessor<TRequest> {
  processPayment(request: TRequest): Promise<PaymentResult>;
  validatePayment(request: TRequest): boolean;
}

class CreditCardProcessor implements PaymentProcessor<
  PaymentRequestMap["credit-card"]
> {
  async processPayment(
    request: PaymentRequestMap["credit-card"],
  ): Promise<PaymentResult> {
    console.log("💳 Charging credit card:", request);

    return {
      success: true,
      status: "SUCCESS",
      transactionId: `cc_${Date.now()}`,
    };
  }

  validatePayment(request: PaymentRequestMap["credit-card"]): boolean {
    const { cardNumber, cvv } = request.details;
    return cardNumber.length === 16 && cvv.length === 3;
  }
}

class PayPalProcessor implements PaymentProcessor<PaymentRequestMap["paypal"]> {
  async processPayment(
    request: PaymentRequestMap["paypal"],
  ): Promise<PaymentResult> {
    console.log("🅿️ Processing PayPal:", request);

    return {
      success: true,
      status: "SUCCESS",
      transactionId: `pp_${Date.now()}`,
    };
  }

  validatePayment(request: PaymentRequestMap["paypal"]): boolean {
    const { email, password } = request.details;
    return email.includes("@") && password.length >= 6;
  }
}

/**
 * Factory Pattern
 *
 * Creates objects without specifying their exact classes. It’s like having a smart factory that knows which product to make based on your request.
 * When to use it
 * @example Payment processing, UI component, API Client
 */
class BankTransferProcessor implements PaymentProcessor<
  PaymentRequestMap["bank-transfer"]
> {
  async processPayment(
    request: PaymentRequestMap["bank-transfer"],
  ): Promise<PaymentResult> {
    console.log("🏦 Bank transfer:", request);

    return {
      success: true,
      status: "SUCCESS",
      transactionId: `bt_${Date.now()}`,
    };
  }

  validatePayment(request: PaymentRequestMap["bank-transfer"]): boolean {
    return request.details.iban.length > 10;
  }
}

class PaymentProcessorFactory {
  private static registry: {
    [K in PaymentMethod]: PaymentProcessor<PaymentRequestMap[K]>;
  } = {
    "credit-card": new CreditCardProcessor(),
    paypal: new PayPalProcessor(),
    "bank-transfer": new BankTransferProcessor(),
  };

  static createProcessor<T extends PaymentMethod>(
    method: T,
  ): PaymentProcessor<PaymentRequestMap[T]> {
    return this.registry[method];
  }
}

function getProcessor<T extends PaymentMethod>(
  method: T,
): PaymentProcessor<PaymentRequestMap[T]> {
  return PaymentProcessorFactory.createProcessor(method);
}

class CheckoutService {
  async processOrder<T extends PaymentMethod>(
    method: T,
    request: PaymentRequestMap[T],
  ): Promise<PaymentResult> {
    const processor = getProcessor(method);

    if (!processor.validatePayment(request)) {
      return {
        success: false,
        status: "FAILED",
        error: "Invalid payment details",
      };
    }

    return processor.processPayment(request);
  }
}

export async function factoryBootstrap() {
  const checkout = new CheckoutService();

  // Credit Card
  const cc = await checkout.processOrder("credit-card", {
    amount: 100,
    currency: "USD",
    orderId: "order_1",
    customerId: "cust_1",
    idempotencyKey: "idem_cc_1",
    details: {
      cardNumber: "1234567812345678",
      cvv: "123",
    },
  });

  console.log("CC:", cc);

  const pp = await checkout.processOrder("paypal", {
    amount: 200,
    currency: "USD",
    orderId: "order_2",
    customerId: "cust_2",
    idempotencyKey: "idem_pp_1",
    details: {
      email: "user@test.com",
      password: "secure123",
    },
  });

  console.log("PayPal:", pp);

  //  Bank Transfer
  const bt = await checkout.processOrder("bank-transfer", {
    amount: 300,
    currency: "EUR",
    orderId: "order_3",
    customerId: "cust_3",
    idempotencyKey: "idem_bt_1",
    details: {
      iban: "DE89370400440532013000",
    },
  });

  console.log("Bank:", bt);

  // ❌ Compile-time error (correctly fails)
  /*
  await checkout.processOrder("paypal", {
    amount: 100,
    currency: "USD",
    orderId: "order_x",
    customerId: "cust_x",
    idempotencyKey: "idem_fail",
    details: {
      cardNumber: "123",
      cvv: "123",
    },
  });
  */
}
