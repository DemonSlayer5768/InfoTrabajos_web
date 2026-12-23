import { useEffect, useMemo, useState } from "react";
import { getMe, updateMyPreferences } from "@/api/users";
import type { ProfilePreferencesState } from "@/features/dashboard/types/profile";

type PreferenceKey = Exclude<keyof ProfilePreferencesState, "theme">;

const initialPreferences: ProfilePreferencesState = {
  emailNotifications: true,
  platformNotifications: true,
  searchableProfile: true,
  theme: null,
};

export function useProfilePreferences() {
  const [preferences, setPreferences] = useState(initialPreferences);
  const [savedPreferences, setSavedPreferences] = useState(initialPreferences);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    getMe()
      .then((me) => {
        if (!active || !me.preferences) return;
        const loaded = me.preferences;
        const nextPreferences = {
          emailNotifications: loaded.emailNotifications,
          platformNotifications: loaded.platformNotifications,
          searchableProfile: loaded.searchableProfile,
          theme: loaded.theme === "LIGHT" || loaded.theme === "DARK"
            ? loaded.theme
            : null,
        };
        setPreferences(nextPreferences);
        setSavedPreferences(nextPreferences);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "No se pudieron cargar tus preferencias.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const dirty = useMemo(
    () => JSON.stringify(preferences) !== JSON.stringify(savedPreferences),
    [preferences, savedPreferences],
  );

  function setPreference(key: PreferenceKey, checked: boolean) {
    setPreferences((current) => ({ ...current, [key]: checked }));
  }

  function setTheme(theme: "LIGHT" | "DARK") {
    setPreferences((current) => ({ ...current, theme }));
  }

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const me = await updateMyPreferences(preferences);
      if (me.preferences) {
        setPreferences({
          emailNotifications: me.preferences.emailNotifications,
          platformNotifications: me.preferences.platformNotifications,
          searchableProfile: me.preferences.searchableProfile,
          theme:
            me.preferences.theme === "LIGHT" || me.preferences.theme === "DARK"
              ? me.preferences.theme
              : null,
        });
        setSavedPreferences({
          emailNotifications: me.preferences.emailNotifications,
          platformNotifications: me.preferences.platformNotifications,
          searchableProfile: me.preferences.searchableProfile,
          theme:
            me.preferences.theme === "LIGHT" || me.preferences.theme === "DARK"
              ? me.preferences.theme
              : null,
        });
      } else {
        setSavedPreferences(preferences);
      }
      setSaved(true);
      return true;
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudieron guardar tus preferencias.",
      );
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    preferences,
    setPreference,
    setTheme,
    loading,
    saving,
    error,
    dirty,
    saved,
    save,
  };
}

export type ProfilePreferencesController = ReturnType<
  typeof useProfilePreferences
>;
