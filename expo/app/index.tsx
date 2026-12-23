import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GameView } from "@/components/GameView";

export default function GameScreen() {
  const insets = useSafeAreaInsets();

  // The game draws to its own edges, so the screen keeps it clear of the notch and the home indicator.
  return (
    <View
      className="flex-1 bg-background"
      style={{
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      <StatusBar hidden />
      <GameView />
    </View>
  );
}
