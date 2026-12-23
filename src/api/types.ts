export type RegisterIntent = "CLIENT" | "WORKER" | "BOTH";
export type Role = "CLIENT" | "WORKER" | "ADMIN";

export type UserRoleAssignment = {
  userId: string;
  userName: string;
  roleId: number;
  roleName: Role | null;
};

export type UserPreferences = {
  emailNotifications: boolean;
  platformNotifications: boolean;
  searchableProfile: boolean;
  theme: "LIGHT" | "DARK" | "SYSTEM" | null;
};

export type ProfileAddress = {
  id: string;
  alias: string | null;
  street: string;
  exteriorNumber: string | null;
  interiorNumber: string | null;
  neighborhood: string | null;
  city: string;
  state: string;
  postalCode: string | null;
  country: string | null;
  isDefault: boolean;
};

export type WorkerProfile = {
  id: string;
  description: string | null;
  experienceYears: number;
  occupation: string | null;
  specialty: string | null;
  baseRate: number | null;
  baseRateUnit: string | null;
  coverageCity: string | null;
  coverageRadiusKm: number | null;
  coverageNotes: string | null;
  availability: "AVAILABLE" | "BUSY" | "UNAVAILABLE" | null;
  averageRating: number;
  totalReviews: number;
  verified: boolean;
};

export type WorkerPortfolioImage = {
  id: string;
  imageUrl: string;
  caption: string | null;
  position: number;
};

export type AuthUser = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  phone?: string | null;
  status: string;
  roles: Role[];
  roleAssignments?: UserRoleAssignment[];
};

export type Me = AuthUser & {
  phone?: string | null;
  birthday?: string | null;
  bio?: string | null;
  profileImage?: string | null;
  emailVerifiedAt?: string | null;
  hasWorkerProfile?: boolean;
  hasClientProfile?: boolean;
  createdAt?: string | null;
  preferences?: UserPreferences;
  addresses?: ProfileAddress[];
  workerProfile?: WorkerProfile | null;
  portfolio?: WorkerPortfolioImage[];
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
