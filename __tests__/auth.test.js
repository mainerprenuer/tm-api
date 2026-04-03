import jwt from 'jsonwebtoken';
import { getUserFromRequest } from '../lib/auth';

// Tests for the Authentication Utility Functions

describe('Authentication Core Logic', () => {
  beforeAll(() => {
    process.env.JWT_SECRET = 'test_secret_for_jwt';
  });

  describe('getUserFromRequest', () => {
    it('returns null if there is no authorization header', () => {
      const req = { headers: new Headers() };
      const result = getUserFromRequest(req);
      expect(result).toBeNull();
    });

    it('returns null if header does not start with Bearer', () => {
      const req = { headers: new Headers({ authorization: 'Basic 123' }) };
      const result = getUserFromRequest(req);
      expect(result).toBeNull();
    });

    it('returns null if token is invalid or tampered', () => {
      const req = { headers: new Headers({ authorization: 'Bearer invalid_token_123' }) };
      const result = getUserFromRequest(req);
      expect(result).toBeNull();
    });

    it('successfully extracts and decodes a valid JWT payload', () => {
      const mockPayload = { id: 'user123', email: 'test@example.com' };
      const validToken = jwt.sign(mockPayload, process.env.JWT_SECRET);
      
      const req = { headers: new Headers({ authorization: `Bearer ${validToken}` }) };
      const result = getUserFromRequest(req);
      
      expect(result).not.toBeNull();
      expect(result.id).toBe(mockPayload.id);
      expect(result.email).toBe(mockPayload.email);
    });
  });
});
