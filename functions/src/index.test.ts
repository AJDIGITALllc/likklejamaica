import 'firebase-functions-test';
import { checkoutCreate } from './index';

jest.mock('firebase-admin', () => ({
  initializeApp: jest.fn(),
  firestore: () => ({
    collection: () => ({
      doc: () => ({
        get: () => Promise.resolve({ exists: true, data: () => ({ price: 0 }) }),
      }),
    }),
  }),
}));

jest.mock('stripe', () => {
  return jest.fn().mockImplementation(() => ({
    paymentIntents: {
      create: jest.fn().mockResolvedValue({ client_secret: 'test_secret' }),
    },
  }));
});


describe('checkoutCreate', () => {
  it('should return a 400 error for an invalid amount', async () => {
    const req = {
      body: {
        userId: 'testUser',
        itemType: 'deal',
        itemId: 'testItem',
      },
    } as any;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as any;

    await checkoutCreate(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });
});
