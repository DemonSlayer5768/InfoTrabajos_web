export type RegisterIntent = "CLIENT" | "WORKER" | "BOTH";

export type RegisterPayload = {
  name: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string | null;
  intent: RegisterIntent;
};

export type AuthResponse = {
  user: {
    id: string;
    name: string;
    lastName: string;
    email: string;
    phone?: string | null;
    status: string;
    roles: string[];
  };
  accessToken: string;
  refreshToken: string;
};
