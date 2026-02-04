import { Boss, NightType } from '@types';
import { FINAL_BOSSES } from '../data/finalBosses.js';

/**
 * Get all unique Night 1 boss names, sorted alphabetically
 */
export const getNight1Options = () => {
  const options = [...new Set(FINAL_BOSSES.flatMap(b => b.night1))];
  return options.sort();
};

/**
 * Get all unique Night 2 boss names, sorted alphabetically
 */
export const getNight2Options = () => {
  const options = [...new Set(FINAL_BOSSES.flatMap(b => b.night2))];
  return options.sort();
};

/**
 * Build lookup maps for quick boss lookups
 * Returns { night1: { bossName: [finalBoss, ...] }, night2: { ... } }
 */
export const buildBossLookup = () => {
  const lookup: Record<NightType, Record<string, Boss[]>> = { night1: {}, night2: {} };

  FINAL_BOSSES.forEach((boss) => {
    boss.night1.forEach((n1) => {
      if (!lookup.night1[n1]) lookup.night1[n1] = [];
      lookup.night1[n1].push(boss);
    });
    boss.night2.forEach((n2) => {
      if (!lookup.night2[n2]) lookup.night2[n2] = [];
      lookup.night2[n2].push(boss);
    });
  });

  return lookup;
};

/**
 * Resolve which final bosses are possible given the current selections
 */
export const resolveFinalBosses = (night1Selection: string | null, night2Selection: string | null) => {
  return FINAL_BOSSES.filter((boss) => {
    if (night1Selection && !boss.night1.includes(night1Selection)) return false;
    if (night2Selection && !boss.night2.includes(night2Selection)) return false;
    return true;
  });
};

/**
 * Get valid options for a night type based on current possible final bosses
 */
export const getValidOptions = (nightType: NightType, possibleBosses: Boss[], allOptions: string[]) => {
  return allOptions.filter((opt) => 
    possibleBosses.some((boss) => boss[nightType].includes(opt))
  );
};

/**
 * Get count of how many final bosses this option leads to
 */
export const getBossCountForOption = (nightType: NightType, option: string, possibleBosses: Boss[]) => {
  return possibleBosses.filter((boss) => boss[nightType].includes(option)).length;
};