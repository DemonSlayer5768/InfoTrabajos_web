export type ProfileSection =
  | "personal"
  | "addresses"
  | "professional"
  | "security"
  | "preferences";

export type Profile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthday: string;
  bio: string;
  profileImage: string | null;
  emailVerified: boolean;
};

export type ProfileField =
  | "firstName"
  | "lastName"
  | "phone"
  | "birthday"
  | "bio";

export type ProfilePreferencesState = {
  emailNotifications: boolean;
  platformNotifications: boolean;
  searchableProfile: boolean;
  theme: "LIGHT" | "DARK" | null;
};
