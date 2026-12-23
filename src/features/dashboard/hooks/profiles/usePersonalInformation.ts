import { useEffect, useMemo, useState } from "react";
import { getMe, updateMyProfile } from "@/api/users";
import { useAuth } from "@/hooks/useAuth";
import type { Profile, ProfileField } from "@/features/dashboard/types/profile";

const initialProfile: Profile = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthday: "",
  bio: "",
  profileImage: null,
  emailVerified: false,
};

export function usePersonalInformation() {
  const { setUser } = useAuth();
  const [profile, setProfile] = useState(initialProfile);
  const [savedProfile, setSavedProfile] = useState(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    getMe()
      .then((me) => {
        if (!active) return;
        setUser(me);
        const loadedProfile: Profile = {
          firstName: me.name,
          lastName: me.lastName,
          email: me.email,
          phone: me.phone ?? "",
          birthday: me.birthday ?? "",
          bio: me.bio ?? "",
          profileImage: me.profileImage ?? null,
          emailVerified: Boolean(me.emailVerifiedAt),
        };
        setProfile(loadedProfile);
        setSavedProfile(loadedProfile);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "No se pudo cargar tu información personal.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [setUser]);

  const dirty = useMemo(
    () => JSON.stringify(profile) !== JSON.stringify(savedProfile),
    [profile, savedProfile],
  );

  useEffect(() => {
    if (!saved) return;

    const timeoutId = window.setTimeout(() => setSaved(false), 2800);
    return () => window.clearTimeout(timeoutId);
  }, [saved]);

  function updateField(field: ProfileField, value: string) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  async function save() {
    if (!dirty) return false;
    setSaving(true);
    setError(null);
    try {
      const me = await updateMyProfile({
        name: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone || null,
        birthday: profile.birthday || null,
        bio: profile.bio || null,
      });
      setUser(me);
      const updatedProfile: Profile = {
        ...profile,
        firstName: me.name,
        lastName: me.lastName,
        email: me.email,
        phone: me.phone ?? "",
        birthday: me.birthday ?? "",
        bio: me.bio ?? "",
        profileImage: me.profileImage ?? null,
        emailVerified: Boolean(me.emailVerifiedAt),
      };
      setProfile(updatedProfile);
      setSavedProfile(updatedProfile);
      setSaved(true);
      return true;
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudieron guardar los cambios.",
      );
      return false;
    } finally {
      setSaving(false);
    }
  }

  function cancel() {
    setProfile(savedProfile);
    setSaved(false);
    setError(null);
  }

  return {
    profile,
    updateField,
    dirty,
    saved,
    save,
    cancel,
    loading,
    saving,
    error,
  };
}
