import type { ImageSourcePropType } from "react-native";

export type LevelAssets = {
  bg: ImageSourcePropType;
  images: ImageSourcePropType[];
};

export const levelAssets: Record<number, LevelAssets> = {
  1: {
    bg: require("./1/bg.png"),
    images: [
      require("./1/1.png"),
      require("./1/2.png"),
    ],
  },
  2: {
    bg: require("./2/bg.png"),
    images: [
      require("./2/1.png"),
      require("./2/2.png"),
      require("./2/3.png"),
    ],
  },
  3: {
    bg: require("./3/bg.png"),
    images: [
      require("./3/1.png"),
      require("./3/2.png"),
      require("./3/3.png"),
    ],
  },
  4: {
    bg: require("./4/bg.png"),
    images: [
      require("./4/1.png"),
      require("./4/2.png"),
      require("./4/3.png"),
    ],
  },
  5: {
    bg: require("./5/bg.png"),
    images: [
      require("./5/1.png"),
      require("./5/2.png"),
      require("./5/3.png"),
      require("./5/4.png"),
    ],
  },
  6: {
    bg: require("./6/bg.png"),
    images: [
      require("./6/1.png"),
      require("./6/2.png"),
      require("./6/3.png"),
      require("./6/4.png"),
    ],
  },
  7: {
    bg: require("./7/bg.png"),
    images: [
      require("./7/1.png"),
      require("./7/2.png"),
      require("./7/3.png"),
      require("./7/4.png"),
      require("./7/5.png"),
      require("./7/6.png"),
    ],
  },
  8: {
    bg: require("./8/bg.png"),
    images: [
      require("./8/1.png"),
      require("./8/2.png"),
      require("./8/3.png"),
      require("./8/4.png"),
      require("./8/5.png"),
      require("./8/6.png"),
    ],
  }
} as const;
