import { Image } from "expo-image";
import { useCallback, useState, type ComponentType } from "react";
import { ActivityIndicator, StyleSheet, TurboModuleRegistry, View } from "react-native";
import type { AndroidWebViewProps, IOSWebViewProps } from "react-native-webview/lib/WebViewTypes";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { GAME_URL, isGameAddress } from "@/lib/game";
import { useThemeColors } from "@/lib/theme";

// The web view is native code: an app built before it was added has none, and importing it there stops the app.
// Typed with the iPhone and Android props only: the package's own type also mixes in Windows props that conflict.
const WebView: ComponentType<IOSWebViewProps & AndroidWebViewProps> | null = TurboModuleRegistry.get("RNCWebViewModule")
  ? (require("react-native-webview") as { WebView: ComponentType<IOSWebViewProps & AndroidWebViewProps> }).WebView
  : null;

type Phase = "loading" | "ready" | "failed";

/** The game, full size. Shows the launch art while it loads and a retry when it cannot be reached. */
export function GameView() {
  const colors = useThemeColors();
  const [phase, setPhase] = useState<Phase>("loading");
  // A new key remounts the web view, which a failed first load needs: reload() has no page to reload.
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setPhase("loading");
    setAttempt((value) => value + 1);
  }, []);

  if (!WebView) {
    return (
      <Notice
        title="Atualize o aplicativo"
        body="Esta versão do aplicativo ainda não consegue abrir o jogo. Instale a versão mais recente."
      />
    );
  }

  return (
    <View className="flex-1 bg-background">
      {phase !== "failed" && (
        <WebView
          key={attempt}
          source={{ uri: GAME_URL }}
          style={{ flex: 1, backgroundColor: colors.background }}
          containerStyle={{ backgroundColor: colors.background }}
          originWhitelist={["https://*"]}
          onShouldStartLoadWithRequest={(request) => isGameAddress(request.url)}
          setSupportMultipleWindows={false}
          javaScriptEnabled
          domStorageEnabled
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          allowsBackForwardNavigationGestures={false}
          bounces={false}
          overScrollMode="never"
          scrollEnabled={false}
          textZoom={100}
          automaticallyAdjustContentInsets={false}
          contentInsetAdjustmentBehavior="never"
          onLoadEnd={() => setPhase((current) => (current === "failed" ? current : "ready"))}
          onError={() => setPhase("failed")}
          onHttpError={(event) => {
            if (event.nativeEvent.statusCode >= 400 && isGameAddress(event.nativeEvent.url)) setPhase("failed");
          }}
          // The phone stops the page when memory runs short; start it again instead of leaving a blank screen.
          onContentProcessDidTerminate={retry}
          onRenderProcessGone={retry}
        />
      )}
      {phase === "loading" && (
        <View style={StyleSheet.absoluteFill} className="items-center justify-center bg-background" pointerEvents="none">
          <Image
            source={require("../assets/launch.jpg")}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            accessibilityLabel=""
          />
          <View style={StyleSheet.absoluteFill} className="bg-background/60" />
          <Text className="text-[28px] font-bold tracking-widest text-foreground">SUPERCAR</Text>
          <Text className="mb-item text-[15px] font-semibold tracking-[4px] text-primary">HIGHWAY DASH</Text>
          <View className="flex-row items-center gap-stack">
            <ActivityIndicator color={colors.foreground} />
            <Text className="text-[15px] text-foreground">Abrindo o jogo…</Text>
          </View>
        </View>
      )}
      {phase === "failed" && (
        <Notice
          title="Não foi possível abrir o jogo"
          body="Verifique sua conexão com a internet e tente de novo."
          action={{ label: "Tentar novamente", onPress: retry }}
        />
      )}
    </View>
  );
}

function Notice({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { label: string; onPress: () => void };
}) {
  return (
    <View className="flex-1 items-center justify-center bg-background px-margin">
      <Text className="mb-stack text-center text-[22px] font-bold text-foreground">{title}</Text>
      <Text className="mb-group max-w-[420px] text-center text-[17px] text-muted-foreground">{body}</Text>
      {action ? (
        <Button className="min-w-[200px]" onPress={action.onPress}>
          {action.label}
        </Button>
      ) : null}
    </View>
  );
}
