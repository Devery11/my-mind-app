import {useState} from "react";

export function useLives (initial = 3){
  const [lives,setLives] = useState(initial);
  return {
    lives,
    lose: () => setLives(v => Math.max(0,v-1)),
    reset: (n = initial) => setLives(n),
    dead: lives <= 0
  };
}
