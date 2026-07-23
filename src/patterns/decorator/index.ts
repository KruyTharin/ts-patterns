// SaaS Feature Enhancement System
interface UserAccount {
  getFeatures(): string[];
  calculateCost(): number;
  getStorageLimit(): number; // in GB
  getAPILimit(): number; // requests per month
}

class BasicAccount implements UserAccount {
  getFeatures(): string[] {
    return ["Basic Dashboard", "Email Support"];
  }
  calculateCost(): number {
    return 0; // Free tier
  }
  getStorageLimit(): number {
    return 1; // 1GB
  }
  getAPILimit(): number {
    return 1000; // 1K requests
  }
}

abstract class AccountDecorator implements UserAccount {
  protected account: UserAccount;
  constructor(account: UserAccount) {
    this.account = account;
  }
  getFeatures(): string[] {
    return this.account.getFeatures();
  }
  calculateCost(): number {
    return this.account.calculateCost();
  }
  getStorageLimit(): number {
    return this.account.getStorageLimit();
  }
  getAPILimit(): number {
    return this.account.getAPILimit();
  }
}

class PremiumDecorator extends AccountDecorator {
  getFeatures(): string[] {
    return [
      ...super.getFeatures(),
      "Advanced Analytics",
      "Priority Support",
      "Custom Branding",
    ];
  }
  calculateCost(): number {
    return super.calculateCost() + 29.99;
  }
  getStorageLimit(): number {
    return super.getStorageLimit() + 10; // +10GB
  }
  getAPILimit(): number {
    return super.getAPILimit() + 9000; // +9K requests
  }
}

class TeamCollaborationDecorator extends AccountDecorator {
  private teamSize: number;
  constructor(account: UserAccount, teamSize: number) {
    super(account);
    this.teamSize = teamSize;
  }
  getFeatures(): string[] {
    return [
      ...super.getFeatures(),
      "Team Management",
      "Shared Workspaces",
      "Real-time Collaboration",
    ];
  }
  calculateCost(): number {
    return super.calculateCost() + this.teamSize * 5.99;
  }
  getStorageLimit(): number {
    return super.getStorageLimit() + this.teamSize * 2; // +2GB per team member
  }
}

class AdvancedSecurityDecorator extends AccountDecorator {
  getFeatures(): string[] {
    return [
      ...super.getFeatures(),
      "Two-Factor Authentication",
      "SSO Integration",
      "Advanced Encryption",
    ];
  }
  calculateCost(): number {
    return super.calculateCost() + 19.99;
  }
}

class AccountBuilder {
  private account: UserAccount;
  constructor() {
    this.account = new BasicAccount();
  }
  addPremium(): AccountBuilder {
    this.account = new PremiumDecorator(this.account);
    return this;
  }
  addTeamCollaboration(teamSize: number): AccountBuilder {
    this.account = new TeamCollaborationDecorator(this.account, teamSize);
    return this;
  }
  addAdvancedSecurity(): AccountBuilder {
    this.account = new AdvancedSecurityDecorator(this.account);
    return this;
  }
  build(): UserAccount {
    return this.account;
  }
}

const enterpriseAccount = new AccountBuilder()
  .addPremium()
  .addTeamCollaboration(10)
  .addAdvancedSecurity()
  .build();
console.log("Features:", enterpriseAccount.getFeatures());
console.log("Monthly Cost: $" + enterpriseAccount.calculateCost());
console.log("Storage: " + enterpriseAccount.getStorageLimit() + "GB");
console.log(
  "API Limit: " + enterpriseAccount.getAPILimit() + " requests/month",
);
