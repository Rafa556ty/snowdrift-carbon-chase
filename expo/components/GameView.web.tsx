import { View } from "react-native";

import { GAME_URL } from "@/lib/game";

/** The game in the browser: the same page the phone opens, in a frame. */
export function GameView() {
  return (
    <View className="flex-1 bg-background">
      <iframe
        src={GAME_URL}
        title="Supercar Highway Dash"
        allow="autoplay; fullscreen; gamepad"
        style={{ border: 0, width: "100%", height: "100%", display: "block" }}
      />
    </View>
  );
}
