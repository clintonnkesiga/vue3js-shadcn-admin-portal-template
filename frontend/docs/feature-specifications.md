# SmartFloat Platform — Feature Specifications

> Detailed feature specifications as outlined in **Schedule 1** of the agreement.

---

## 1. Authentication System (SRS 4.1)

Manages secure access to the platform.

### Requirements

- Multi-factor authentication (MFA) using username/password plus **SMS OTP**
- Session token management with auto-refresh
- Secure logout with session invalidation
- Password strength enforcement
- **Account lockout** after failed attempts

### Deliverables

- Secure login/logout functionality
- MFA via SMS gateway
- Role-based dashboard redirection
- Password change workflows with notifications

---

## 2. Smart Float Funding via SMS Integration

Enables **automated float funding** of existing agent wallets based on deposit confirmations received via SMS.

### Core Functionality

Utilizes pre-existing hierarchical wallets to process top-ups from **MTN/Airtel Mobile Money** and bank transfers.

### Validation Process

The system retrieves and parses SMS messages to validate:

- Agent Codes
- KYC/KYB status
- Transaction uniqueness (duplicate prevention)

### Controls

- Budget enforcement post-credit
- Fraud detection checks
- Threshold-based approval workflows

### Key Deliverables

- SMS Parsing Engine
- Agent Lookup & Validation Service
- Wallet Credit Engine
- **SMS Source Validation Module** (spoofing prevention)

### Security Constraints

- SMS messages are treated as **triggers** rather than authoritative proof of funds
- All data must be encrypted
- Implement **idempotency controls**

---

## 3. Float Allocation (SRS 4.3)

Focuses on the internal movement of float within the system.

### Requirements

- Transfer initiation with validation
- **Real-time source balance verification**
- Atomic transfer execution with rollback on failure

### Deliverables

- Float transfer interface (Dashboard / API)
- Balance checking service
- Approval workflow integration
- Notification system for transfer events

---

## 4. Payments and Disbursements Engine (SRS 4.4)

Handles outward payments and disbursements.

### Requirements

- Payment initiation with real-time balance verification
- Retry logic for atomic execution
- Failure handling with rollback

### Special Features

- **Bulk payout processing** via CSV/Excel
- **QuickPay module** for instant disbursements
- Pre-validation of recipient phone numbers

### Deliverables

- Bulk upload and QuickPay interfaces
- Payment processing engine with retry mechanisms
- Transaction confirmation system via SMS/email

---

## 5. Wallet Transfer (SRS 4.5)

Manages the hierarchical distribution of funds.

### Requirements

- Bank top-up integration for super agents
- **Downward-only transfers** to lower agents or sub-wallets

### Compliance

- Bank of Uganda (BoU) compliance through KYC re-verification
- Maintained audit trails

### Deliverables

- Bank API integration
- **Hierarchical transfer rules engine**
- Automated distribution rules

---

## 6. Additional Functional Modules

### Onboarding Module (SRS 4.2)

- Organization registration and agent onboarding
- KYC/KYB verification
- **Wallet hierarchy creation**
