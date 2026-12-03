export type RegisterPayload = {
  name: string;
  lastName: string; // ← tu backend lo exige
  email: string;
  password: string;
  phone?: string | null;
};

export type AuthResponse = {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  accessToken: string;
};
