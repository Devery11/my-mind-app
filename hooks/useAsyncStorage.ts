import { useCallback, useEffect, useState } from "react";
import {LevelsMap} from "@/types/levelsMap";
import {loadLevels, saveLevels} from "@/storage/asyncStorage";

export function useAsyncStorage() {
  const [isLoading, setIsLoading] = useState(true);
  const [levels, setLevels] = useState<LevelsMap>({});

  const reload = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await loadLevels();
      setLevels(data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const getGrate = useCallback(
    (id: number) => levels[id]?.grate ?? 0,   // безопасно
    [levels]
  );

  const setGrate = useCallback(
    async (levelId: number, grate: number) => {
      const g = grate;
      setLevels(prev => {
        if (prev[levelId].grate >= g) return prev;
        const next = { ...prev, [levelId]: { grate: g, isAvailable: true } };
        saveLevels(next);
        return next;
      });
    },
    []
  );

  const makeLevelAvailable = useCallback(
    async (levelId: number) => {
      setLevels(prev => {
        const next = { ...prev, [levelId]: { ...prev[levelId], isAvailable: true } };
        saveLevels(next);
        return next;
      });
    },
    []
  );

  return { isLoading, getGrate, setGrate, levels, makeLevelAvailable, reload };
}
