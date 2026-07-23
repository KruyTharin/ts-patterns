type InvoiceBuilderInput = {
  product: string;
  amount: number;
  cost: number;
  taxRate: number;
};

type Invoice = {
  product: string;
  total: number;
};

export class Builder<T> {
  #actual: T;

  private constructor(actual: T) {
    this.#actual = actual;
  }

  static product(product: string) {
    return new Builder<{ product: string }>({ product });
  }

  setAmount(amount: number) {
    return new Builder<T & { amount: number }>({
      ...this.#actual,
      amount,
    });
  }

  setCost(cost: number) {
    return new Builder<T & { cost: number }>({
      ...this.#actual,
      cost,
    });
  }

  setTaxRate(taxRate: number) {
    return new Builder<T & { taxRate: number }>({
      ...this.#actual,
      taxRate,
    });
  }

  build(this: Builder<InvoiceBuilderInput>): Invoice {
    const a = this.#actual as InvoiceBuilderInput;

    return {
      product: a.product,
      total: a.amount * a.cost * (1 + a.taxRate),
    };
  }
}

export const builderBootsrap = () => {
  const invoiceBuilder = Builder.product("iPhone 15")
    .setAmount(100)
    .setCost(10)
    .setTaxRate(0.1)
    .build();

  console.log("Builder", invoiceBuilder);
};
