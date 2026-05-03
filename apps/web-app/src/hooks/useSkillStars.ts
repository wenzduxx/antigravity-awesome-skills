import { useState, useCallback } from 'react';

const STORAGE_KEY = 'saved_skills';
const LEGACY_STORAGE_KEY = 'user_stars';

interface UserStars {
  [skillId: string]: boolean;
}

interface UseSkillStarsReturn {
  hasSaved: boolean;
  handleSaveClick: () => Promise<void>;
  isSaving: boolean;
}

/**
 * Safely parse localStorage data with error handling
 */
function parseStoredStars(storageKey: string): UserStars {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return {};
    const parsed = JSON.parse(stored);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch (error) {
    console.warn(`Failed to parse ${storageKey} from localStorage:`, error);
    return {};
  }
}

function getUserStarsFromStorage(): UserStars {
  return {
    ...parseStoredStars(LEGACY_STORAGE_KEY),
    ...parseStoredStars(STORAGE_KEY),
  };
}

/**
 * Safely save to localStorage with error handling
 */
function saveUserStarsToStorage(stars: UserStars): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stars));
  } catch (error) {
    console.warn(`Failed to save ${STORAGE_KEY} to localStorage:`, error);
  }
}

/**
 * Hook to manage local skill saves in the browser.
 */
export function useSkillStars(skillId: string | undefined): UseSkillStarsReturn {
  const [hasSaved, setHasSaved] = useState<boolean>(() => {
    if (!skillId) return false;
    const userStars = getUserStarsFromStorage();
    return !!userStars[skillId];
  });

  // Use state but sync during render instead of effect to avoid cascading renders
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const [prevSkillId, setPrevSkillId] = useState<string | undefined>(skillId);

  if (skillId !== prevSkillId) {
    setPrevSkillId(skillId);
    if (!skillId) {
      setHasSaved(false);
    } else {
      const userStars = getUserStarsFromStorage();
      setHasSaved(!!userStars[skillId]);
    }
  }

  const [isSaving, setIsSaving] = useState<boolean>(false);

  /**
   * Save a skill locally in this browser without pretending to update shared metrics.
   */
  const handleSaveClick = useCallback(async () => {
    if (!skillId || isSaving) return;

    const userStars = getUserStarsFromStorage();
    if (userStars[skillId]) return;

    setIsSaving(true);
    setHasSaved(true);

    try {
      const updatedStars = { ...userStars, [skillId]: true };
      saveUserStarsToStorage(updatedStars);
    } catch (error) {
      console.error('Failed to save skill locally:', error);
    } finally {
      setIsSaving(false);
    }
  }, [skillId, isSaving]);

  return {
    hasSaved,
    handleSaveClick,
    isSaving
  };
}

export default useSkillStars;
