import AsyncStorage from "@react-native-async-storage/async-storage";
import {Level} from "@/types/level";
import {LevelsMap} from "@/types/levelsMap";

const STORAGE_KEY = "levels.v1";

const RAW_LEVELS = {
  1: {
    grate: 0,
    isAvailable: true,
  },
  2: {
    grate: 0,
    isAvailable: false,
  },
  3: {
    grate: 0,
    isAvailable: false,
  },
  4: {
    grate: 0,
    isAvailable: false,
  },
  5: {
    grate: 0,
    isAvailable: false,
  },
  6: {
    grate: 0,
    isAvailable: false,
  },
  7: {
    grate: 0,
    isAvailable: false,
  },
  8: {
    grate: 0,
    isAvailable: false,
  }
};

export async function loadLevels(): Promise<LevelsMap> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(RAW_LEVELS));
    return RAW_LEVELS;
  };
  const obj = JSON.parse(raw) as Record<string, Level>;
  const out: LevelsMap = {};
  for (const k in obj) {
    out[Number(k)] = obj[k];
  }
  return out;
}

export async function saveLevels(data: LevelsMap) {
  const strObj: Record<string, Level> = {};
  for (const k in data)  {
    strObj[String(k)] = data[k as unknown as number];
  }
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(strObj));
}
