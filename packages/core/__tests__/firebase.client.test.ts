import { app } from '../firebase.client';

describe('Firebase Initialization', () => {
  it('should create a Firebase app instance', () => {
    expect(app).toBeDefined();
  });
});