import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { useCallback, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { useAnimatedRef } from "react-native-reanimated";
import Sortable, { type SortableGridRenderItem } from "react-native-sortables";

const COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FFEAA7",
  "#DDA0DD",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E9",
  "#F0B27A",
  "#82E0AA",
  "#F1948A",
  "#85929E",
  "#73C6B6",
];

type Item = { id: string; label: string; color: string };

const makeData = (count: number): Item[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `item-${i}`,
    label: `Item ${i + 1}`,
    color: COLORS[i % COLORS.length],
  }));

const DATA_30 = makeData(30);
const DATA_3 = makeData(3);

export default function HomeScreen() {
  const sheetRef30 = useRef<TrueSheet>(null);
  const scrollRef30 = useAnimatedRef<Animated.ScrollView>();
  const sheetRef3 = useRef<TrueSheet>(null);
  const scrollRef3 = useAnimatedRef<Animated.ScrollView>();

  const renderItem = useCallback<SortableGridRenderItem<Item>>(
    ({ item }) => (
      <View style={[styles.card, { backgroundColor: item.color }]}>
        <Text style={styles.cardText}>{item.label}</Text>
      </View>
    ),
    [],
  );

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => sheetRef30.current?.present()}
      >
        <Text style={styles.buttonText}>30 Items</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => sheetRef3.current?.present()}
      >
        <Text style={styles.buttonText}>3 Items</Text>
      </Pressable>

      <TrueSheet
        ref={sheetRef30}
        detents={[0.6, 1]}
        scrollable
        grabber
        cornerRadius={16}
      >
        <GestureHandlerRootView>
          <Animated.ScrollView
            ref={scrollRef30}
            nestedScrollEnabled
            contentContainerStyle={styles.scrollContent}
          >
            <Sortable.Grid
              data={DATA_30}
              renderItem={renderItem}
              columns={1}
              rowGap={10}
              columnGap={10}
            />
          </Animated.ScrollView>
        </GestureHandlerRootView>
      </TrueSheet>

      <TrueSheet
        ref={sheetRef3}
        detents={[0.6, 1]}
        scrollable
        grabber
        cornerRadius={16}
      >
        <GestureHandlerRootView>
          <Animated.ScrollView
            ref={scrollRef3}
            nestedScrollEnabled
            contentContainerStyle={styles.scrollContent}
          >
            <Sortable.Grid
              data={DATA_3}
              renderItem={renderItem}
              columns={1}
              rowGap={10}
              columnGap={10}
              scrollableRef={scrollRef3}
            />
          </Animated.ScrollView>
        </GestureHandlerRootView>
      </TrueSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  button: {
    backgroundColor: "#0a7ea4",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    height: 100,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});
