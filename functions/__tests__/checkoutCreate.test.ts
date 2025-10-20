import { DecodedIdToken } from "firebase-admin/lib/auth/token-verifier";
import { Request } from "firebase-functions/lib/common/providers/https";

// 1. Define mock implementations and mock the modules
const createPaymentIntent = jest.fn();

jest.mock("stripe", () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => {
    return {
      paymentIntents: {
        create: createPaymentIntent,
      },
    };
  }),
}));

jest.mock("../src/init", () => ({
  db: {
    collection: jest.fn(),
  },
  admin: {
    firestore: {
      FieldValue: {
        serverTimestamp: jest.fn(),
      },
    },
  },
}));
jest.mock("../src/partners");

// 2. Import code under test and helpers AFTER mocks are defined
import { checkoutCreateHandler } from "../src/checkoutCreate";
import { db } from "../src/init";
import { getStripeAccountId } from "../src/partners";

describe("checkoutCreateHandler", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fail when application_fee_amount is calculated incorrectly", async () => {
    const dealId = "deal-with-low-price";
    const partnerId = "partner-id";
    const uid = "user-id";
    const token: DecodedIdToken = {
      aud: "project-id",
      auth_time: 1234567890,
      exp: 1234567890,
      firebase: { identities: {}, sign_in_provider: "custom" },
      iat: 1234567890,
      iss: "https://securetoken.google.com/project-id",
      sub: "user-id",
      uid: "user-id",
    };
    const rawRequest = {} as Request;

    (db.collection as jest.Mock).mockReturnValue({
      doc: jest.fn(() => ({
        get: jest.fn().mockResolvedValue({
          get: (field: string) => (field === "priceCents" ? 9 : null),
        }),
        set: jest.fn(),
      })),
    });
    (getStripeAccountId as jest.Mock).mockResolvedValue("acct_123");
    createPaymentIntent.mockResolvedValue({ client_secret: "client-secret" });

    await checkoutCreateHandler(
      { dealId, partnerId },
      { auth: { uid, token }, rawRequest }
    );

    // This will fail. The buggy code calculates 0, but the test expects 1.
    expect(createPaymentIntent).toHaveBeenCalledWith(
      expect.objectContaining({
        application_fee_amount: 1,
      })
    );
  });
});
