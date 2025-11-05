export class ReferralCodeUtil {
  private static readonly ALPHANUMERIC_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  private static readonly ALPHA_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  private static readonly NUMERIC_CHARS = '0123456789';

  /**
   * Generate a random alphanumeric code
   */
  static generateAlphanumeric(length: number = 8): string {
    return this.generateRandomString(this.ALPHANUMERIC_CHARS, length);
  }

  /**
   * Generate a random alphabetic code
   */
  static generateAlphabetic(length: number = 8): string {
    return this.generateRandomString(this.ALPHA_CHARS, length);
  }

  /**
   * Generate a random numeric code
   */
  static generateNumeric(length: number = 8): string {
    return this.generateRandomString(this.NUMERIC_CHARS, length);
  }

  /**
   * Generate a code with a specific pattern (e.g., "REF-XXXX-XXXX")
   */
  static generatePatterned(pattern: string): string {
    return pattern.replace(/X/g, () => this.ALPHANUMERIC_CHARS.charAt(Math.floor(Math.random() * this.ALPHANUMERIC_CHARS.length)));
  }

  /**
   * Generate a code with prefix and random suffix
   */
  static generateWithPrefix(prefix: string, suffixLength: number = 6): string {
    const suffix = this.generateAlphanumeric(suffixLength);
    return `${prefix}${suffix}`;
  }

  /**
   * Generate a code with custom character set
   */
  static generateCustom(chars: string, length: number): string {
    return this.generateRandomString(chars, length);
  }

  /**
   * Generate a memorable code (consonant-vowel pattern)
   */
  static generateMemorable(length: number = 8): string {
    const consonants = 'BCDFGHJKLMNPQRSTVWXYZ';
    const vowels = 'AEIOU';
    let result = '';
    
    for (let i = 0; i < length; i++) {
      if (i % 2 === 0) {
        result += consonants.charAt(Math.floor(Math.random() * consonants.length));
      } else {
        result += vowels.charAt(Math.floor(Math.random() * vowels.length));
      }
    }
    
    return result;
  }

  /**
   * Generate a code with word-like pattern
   */
  static generateWordLike(length: number = 8): string {
    const commonSyllables = ['BA', 'BE', 'BI', 'BO', 'BU', 'CA', 'CE', 'CI', 'CO', 'CU', 'DA', 'DE', 'DI', 'DO', 'DU'];
    let result = '';
    
    while (result.length < length) {
      const syllable = commonSyllables[Math.floor(Math.random() * commonSyllables.length)];
      if (result.length + syllable.length <= length) {
        result += syllable;
      } else {
        result += syllable.charAt(0);
      }
    }
    
    return result.substring(0, length);
  }

  private static generateRandomString(chars: string, length: number): string {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Validate if a code matches a specific pattern
   */
  static validatePattern(code: string, pattern: RegExp): boolean {
    return pattern.test(code);
  }

  /**
   * Check if code contains only allowed characters
   */
  static validateCharacters(code: string, allowedChars: string): boolean {
    return code.split('').every(char => allowedChars.includes(char));
  }

  /**
   * Generate a unique code with retry logic
   */
  static async generateUnique(
    generator: () => string,
    existsChecker: (code: string) => Promise<boolean>,
    maxAttempts: number = 10
  ): Promise<string> {
    let attempts = 0;
    
    while (attempts < maxAttempts) {
      const code = generator();
      const exists = await existsChecker(code);
      
      if (!exists) {
        return code;
      }
      
      attempts++;
    }
    
    throw new Error(`Unable to generate unique code after ${maxAttempts} attempts`);
  }
} 