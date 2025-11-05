# Referral System

A comprehensive referral system for tracking and managing referral codes in the LEI Partner API.

## Features

- **CRUD Operations**: Create, read, update, and delete referral codes
- **Random Code Generation**: Multiple algorithms for generating unique referral codes
- **Usage Tracking**: Track referral usage across create, renew, and transfer operations
- **Statistics**: Detailed usage statistics and analytics
- **Filtering & Sorting**: Advanced filtering and sorting capabilities
- **Data Collection**: Comprehensive data collection for analytics

## API Endpoints

### Referral Management

#### Create Referral Code
```http
POST /referrals
Content-Type: application/json

{
  "code": "WELCOME2024", // Optional - auto-generated if not provided
  "name": "Welcome Discount 2024",
  "description": "Special welcome discount",
  "createdBy": "admin",
  "metadata": {
    "discount": 10,
    "validUntil": "2024-12-31"
  }
}
```

#### Get All Referrals
```http
GET /referrals?search=welcome&isActive=true&sortBy=usageCount&sortOrder=desc&page=1&limit=10
```

#### Get Top Referrals
```http
GET /referrals/top?limit=5
```

#### Get Referral by ID
```http
GET /referrals/{id}
```

#### Get Referral by Code
```http
GET /referrals/code/{code}
```

#### Get Usage Statistics
```http
GET /referrals/{id}/stats
```

#### Update Referral
```http
PATCH /referrals/{id}
Content-Type: application/json

{
  "name": "Updated Name",
  "description": "Updated description",
  "metadata": {
    "discount": 15
  }
}
```

#### Toggle Active Status
```http
PATCH /referrals/{id}/toggle
```

#### Delete Referral
```http
DELETE /referrals/{id}
```

#### Link Existing Order to Referral
```http
POST /referrals/link-order
Content-Type: application/json

{
  "orderId": "uuid-of-existing-order",
  "referralCode": "WELCOME2024"
}
```

#### Get Orders by Referral
```http
GET /referrals/{id}/orders
```

#### Get Referral by Order
```http
GET /referrals/order/{orderId}
```

#### Update Usage with Order Details
```http
PATCH /referrals/usage/{usageId}
Content-Type: application/json

{
  "leiNumber": "12345678901234567890",
  "companyName": "Example Corp",
  "userEmail": "user@example.com",
  "usageType": "create"
}
```

## Integration with LEI Operations

The referral system is integrated into the following LEI operations:

### New LEI Registration
```http
POST /rapid-lei/register
Content-Type: application/json

{
  "companyName": "Example Corp",
  "companyNumber": "12345678",
  // ... other fields
  "referralCode": "WELCOME2024" // Optional referral code
}
```

### LEI Renewal
```http
POST /rapid-lei/renew
Content-Type: application/json

{
  "leiNumber": "12345678901234567890",
  "companyName": "Example Corp",
  // ... other fields
  "referralCode": "LOYALTY15" // Optional referral code
}
```

### LEI Transfer
```http
POST /rapid-lei/transfer
Content-Type: application/json

{
  "leiNumber": "12345678901234567890",
  "companyName": "Example Corp",
  // ... other fields
  "referralCode": "PARTNER50" // Optional referral code
}
```

## Code Generation Utilities

The system provides multiple code generation algorithms:

### Alphanumeric Codes
```typescript
ReferralCodeUtil.generateAlphanumeric(8); // e.g., "A1B2C3D4"
```

### Alphabetic Codes
```typescript
ReferralCodeUtil.generateAlphabetic(8); // e.g., "ABCDEFGH"
```

### Numeric Codes
```typescript
ReferralCodeUtil.generateNumeric(8); // e.g., "12345678"
```

### Patterned Codes
```typescript
ReferralCodeUtil.generatePatterned('REF-XXXX-XXXX'); // e.g., "REF-A1B2-C3D4"
```

### Prefix Codes
```typescript
ReferralCodeUtil.generateWithPrefix('VIP', 4); // e.g., "VIPA1B2"
```

### Memorable Codes
```typescript
ReferralCodeUtil.generateMemorable(6); // e.g., "BALOKI"
```

### Word-like Codes
```typescript
ReferralCodeUtil.generateWordLike(8); // e.g., "BECIDO"
```

## Usage Tracking

When a referral code is used in LEI operations, the system automatically:

1. Validates the referral code exists and is active
2. Creates a usage record with detailed information
3. Increments the usage count
4. Stores the full request data for analytics
5. Captures IP address and user agent (if available)
6. Links to the order via tracking ID (if available)

## Order Linking

The system supports linking existing orders to referral codes:

### Automatic Linking
- New LEI operations automatically link to orders via tracking ID
- Order entity stores referral relationship for easy querying

### Manual Linking
- Use `/referrals/link-order` endpoint to link existing orders
- Prevents duplicate linking with validation
- Allows retroactive referral attribution

### Order Queries
- Query orders by referral code
- Query referral usage by order ID
- Update usage details with order information

## Statistics and Analytics

The system provides comprehensive statistics:

- Total usage count per referral
- Usage breakdown by operation type (create, renew, transfer)
- Recent usage history
- Top performing referral codes
- Usage trends over time

## Error Handling

- Invalid referral codes return 404 errors
- Inactive referral codes are rejected
- Duplicate codes return 409 conflicts
- Failed tracking doesn't affect main operations

## Security Considerations

- Referral codes are validated before use
- Usage tracking is non-blocking
- IP addresses and user agents are optional
- Metadata is stored as JSON for flexibility

## Database Schema

The system creates two tables and modifies one existing table:

### referrals
- Primary key: `id` (UUID)
- Unique index on `code`
- Index on `isActive` for filtering

### referral_usages
- Primary key: `id` (UUID)
- Foreign key to `referrals.id`
- Foreign key to `orders.id` (optional)
- Index on `referralId` and `createdAt`
- Index on `orderId` for order lookups

### orders (modified)
- Added `referralId` (UUID, nullable) - Foreign key to referrals
- Added `referralCode` (string, nullable) - Direct referral code storage
- Existing orders remain unaffected

## Configuration

The referral system is automatically integrated into the main application. No additional configuration is required beyond the standard database setup.

## Testing

The system includes comprehensive utilities for testing:

- Random code generation
- Sample data seeding
- Pattern validation
- Usage simulation 