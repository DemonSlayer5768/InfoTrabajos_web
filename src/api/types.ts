export type RegisterIntent = "CLIENT" | "WORKER" | "BOTH";
export type Role = "CLIENT" | "WORKER" | "ADMIN";

export type AuthUser = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  phone?: string | null;
  status: string;
  roles: Role[];
};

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
    roles: Role[];
  };
  accessToken: string;
  refreshToken: string;
};

export type RegisterResponse = {
  success: boolean;
  message: string;
  user: {
    id: string;
    email: string;
    status: string;
  };
};

export type VerifyEmailResponse = {
  success: boolean;
  message: string;
  user: {
    id: string;
    name: string;
    lastName: string;
    email: string;
    phone: string | null;
    status: string;
    emailVerifiedAt: string;
    roles: Role[];
  };
  accessToken: string;
  refreshToken: string;
  roles: Role[];
};

export type ResendVerificationResponse = {
  success: boolean;
  message: string;
};
