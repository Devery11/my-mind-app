import React, {useEffect, useMemo, useRef, useState} from "react";
import type {ImageSourcePropType} from "react-native";
import {FlatList, Image, Pressable, StyleSheet, useWindowDimensions, View} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {FinishModal} from "@/components/finishModal";
import {useAsyncStorage} from "@/hooks/useAsyncStorage";

type Card = {
  id: string;             // уникальный id карточки в колоде
  key: string;            // ключ пары (по нему сравниваем)
  src: ImageSourcePropType;
  flipped: boolean;       // открыта сейчас?
  matched: boolean;       // уже найдена пара?
};

type GameProps = {
  images: ImageSourcePropType[];
  pairs?: number;
  initialRevealMs?: number;
  flipDelayMs?: number;
  resetLives: (n?: number) => void;
  loseLive: () => void;
  isDead: boolean;
  lives: number;
  levelId: number;
};


export default function GameMemory({
    images,
    pairs = images.length,
    flipDelayMs = 2000,
    resetLives,
    loseLive,
  isDead,
  lives,
                                     levelId,
}: GameProps) {
  const numCols = images.length >= 6 ? 3 : 2;
  const gap = numCols === 2 ? 15 : 10;

  const deck = useMemo(() => buildDeck(images.slice(0, pairs)), [images, pairs]);
  const [cards, setCards] = useState<Card[]>(deck);
  const [picked, setPicked] = useState<number[]>([]);
  const lockRef = useRef(true);
  const [showAll, setShowAll] = useState(true);
  const { setGrate, makeLevelAvailable, reload } = useAsyncStorage();

  useEffect(() => {
    resetLives();
    setCards(deck);
    setShowAll(true);
    setTimeout(() => {
      setShowAll(false);
      lockRef.current = false;
    }, flipDelayMs);

  }, [deck]);

  // Ход: открыть карту, сравнить пару
  const onPressCard = (index: number) => {
    if (lockRef.current) return;
    setCards((prev) => {
      const c = prev[index];
      if (c.flipped || c.matched) return prev; // уже открыта/собрана
      const next = [...prev];
      next[index] = { ...c, flipped: true };
      return next;
    });
    setPicked((prev) => {
      const next = [...prev, index];
      if (next.length === 2) {
        lockRef.current = true;
        const [a, b] = next;
        const ca = cards[a] ?? deck[a]; // страховка при быстром клике
        const cb = cards[b] ?? deck[b];
        const isMatch = (ca?.key ?? "") === (cb?.key ?? "");
        const delay = isMatch ? 10 : 1000
        setTimeout(() => {
          setCards((prev) => {
            const arr = [...prev];
            if (isMatch) {
              arr[a] = { ...arr[a], matched: true };
              arr[b] = { ...arr[b], matched: true };
            } else {
              loseLive();
              arr[a] = { ...arr[a], flipped: false };
              arr[b] = { ...arr[b], flipped: false };
            }
            return arr;
          });
          lockRef.current = false;
        }, delay);
        return [];
      }
      return next;
    });
  };

  const allMatched = cards.every((c) => c.matched);

  useEffect(() => {
    if(allMatched) {
      setGrate(levelId, lives);
    }
    if(allMatched && levelId <= 8) {
      makeLevelAvailable(levelId + 1);
    }
  }, [allMatched]);

  return (
    <View style={{ flex: 1 }}>
      <FinishModal
        variant={allMatched ? "win" : "lose"}
        visible={allMatched || isDead}
        lives={lives}
      />
      <FlatList
        data={cards}
        keyExtractor={(x) => x.id}
        numColumns={numCols}
        columnWrapperStyle={{ gap: gap }}
        scrollEnabled={false}
        contentContainerStyle={{
          rowGap: gap,
          justifyContent: "center",
          alignItems: "center",
          flex: 1
      }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <CardView
            size={numCols === 2 ? 150 : 102.67}
            src={item.src}
            faceUp={showAll || item.flipped || item.matched}
            disabled={lockRef.current || item.matched}
            onPress={() => onPressCard(index)}
          />
        )}
      />
    </View>
  );
}

// постройка колоды: дублируем каждую картинку и перемешиваем
function buildDeck(images: ImageSourcePropType[]): Card[] {
  const pairs: Card[] = [];
  images.forEach((src, i) => {
    const key = `k${i}`;
    pairs.push({ id: `${key}-a`, key, src, flipped: false, matched: false });
    pairs.push({ id: `${key}-b`, key, src, flipped: false, matched: false });
  });

  return shuffle(pairs);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Упрощённый вид карточки (без анимации переворота)
function CardView({
                    size,
                    src,
                    faceUp,
                    onPress,
                    disabled,
                  }: {
  size: number;
  src: ImageSourcePropType;
  faceUp: boolean;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.card,
        { width: size, height: size },
        pressed && !disabled && { opacity: 0.9 },
      ]}
      android_ripple={{ color: "rgba(0,0,0,0.08)" }}
      accessibilityRole="button"
    >
      {faceUp ? (
        <View style={styles.imgContainer}>
          <Image source={src} style={styles.img} />
        </View>
      ) : (
        <LinearGradient
          colors={["#43BCF0", "#541896", "#711280"]}
          style={{height: "100%", width: "100%"}}
        >
          <View style={styles.back}>
            <Image style={styles.imgBack} source={require('@/assets/images/logo.png')} />
          </View>
        </LinearGradient>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#2E2B42",
    boxSizing: "border-box",
  },
  imgContainer: {
    borderRadius: 12,
    borderWidth: 4,
    borderColor: "#6EBCF7",
    padding: 4,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  img: { resizeMode: "contain", width: "100%", height: "100%" },
  back: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  imgBack: {
    resizeMode: "cover",
    width: "65%",
    height: "65%"
  },
});
