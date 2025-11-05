import { ReferralCodeUtil } from './referral-code.util';

export interface ReferralSeedData {
  code?: string;
  name: string;
  description?: string;
  createdBy?: string;
  metadata?: Record<string, any>;
}

export class ReferralSeederUtil {
  /**
   * Generate sample referral codes for testing and initial setup
   */
  static generateSampleReferrals(): ReferralSeedData[] {
    return [
      {
        code: 'WELCOME2024',
        name: 'Welcome Discount 2024',
        description: 'Special welcome discount for new customers in 2024',
        createdBy: 'system',
        metadata: { discount: 10, validUntil: '2024-12-31' }
      },
      {
        code: 'PARTNER50',
        name: 'Partner Program',
        description: 'Partner referral program with 50% commission',
        createdBy: 'admin',
        metadata: { commission: 50, type: 'partner' }
      },
      {
        code: 'BULK20',
        name: 'Bulk Order Discount',
        description: '20% discount for bulk LEI orders',
        createdBy: 'system',
        metadata: { discount: 20, minQuantity: 5 }
      },
      {
        code: 'LOYALTY15',
        name: 'Loyalty Program',
        description: '15% discount for returning customers',
        createdBy: 'system',
        metadata: { discount: 15, type: 'loyalty' }
      },
      {
        code: 'SEASONAL25',
        name: 'Seasonal Promotion',
        description: '25% off seasonal promotion',
        createdBy: 'marketing',
        metadata: { discount: 25, season: 'summer' }
      }
    ];
  }

  /**
   * Generate random referral codes for testing
   */
  static generateRandomReferrals(count: number = 10): ReferralSeedData[] {
    const referrals: ReferralSeedData[] = [];
    
    for (let i = 0; i < count; i++) {
      const code = ReferralCodeUtil.generateAlphanumeric(8);
      referrals.push({
        code,
        name: `Test Referral ${i + 1}`,
        description: `Generated test referral code ${i + 1}`,
        createdBy: 'seeder',
        metadata: { 
          generated: true, 
          timestamp: new Date().toISOString(),
          testId: i + 1
        }
      });
    }
    
    return referrals;
  }

  /**
   * Generate referral codes with specific patterns
   */
  static generatePatternedReferrals(): ReferralSeedData[] {
    return [
      {
        code: ReferralCodeUtil.generatePatterned('REF-XXXX-XXXX'),
        name: 'Standard Referral',
        description: 'Standard referral code with pattern',
        createdBy: 'system'
      },
      {
        code: ReferralCodeUtil.generateWithPrefix('VIP', 4),
        name: 'VIP Referral',
        description: 'VIP customer referral code',
        createdBy: 'admin',
        metadata: { type: 'vip', benefits: ['priority', 'discount'] }
      },
      {
        code: ReferralCodeUtil.generateMemorable(6),
        name: 'Memorable Code',
        description: 'Easy to remember referral code',
        createdBy: 'system',
        metadata: { type: 'memorable' }
      },
      {
        code: ReferralCodeUtil.generateWordLike(8),
        name: 'Word-like Code',
        description: 'Code that looks like a word',
        createdBy: 'system',
        metadata: { type: 'word-like' }
      }
    ];
  }

  /**
   * Generate referral codes for different business scenarios
   */
  static generateBusinessReferrals(): ReferralSeedData[] {
    return [
      {
        code: 'STARTUP30',
        name: 'Startup Discount',
        description: '30% discount for startup companies',
        createdBy: 'business',
        metadata: { 
          discount: 30, 
          target: 'startup',
          requirements: ['company_age < 2_years']
        }
      },
      {
        code: 'ENTERPRISE40',
        name: 'Enterprise Package',
        description: '40% discount for enterprise customers',
        createdBy: 'business',
        metadata: { 
          discount: 40, 
          target: 'enterprise',
          requirements: ['employees > 1000']
        }
      },
      {
        code: 'FINANCE25',
        name: 'Financial Services',
        description: '25% discount for financial services companies',
        createdBy: 'business',
        metadata: { 
          discount: 25, 
          target: 'finance',
          requirements: ['sector = financial']
        }
      },
      {
        code: 'GOVERNMENT20',
        name: 'Government Discount',
        description: '20% discount for government entities',
        createdBy: 'business',
        metadata: { 
          discount: 20, 
          target: 'government',
          requirements: ['entity_type = government']
        }
      }
    ];
  }
} 