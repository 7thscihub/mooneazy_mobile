import React, { useState } from "react";
import {
  Platform,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  Linking,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { C } from "../../theme/colors";

export interface DownloadButtonProps {
  /**
   * Target URL or file path for the app download.
   * Defaults to "/mooneazy.apk".
   */
  downloadUrl?: string;

  /**
   * Suggested file name when downloading from the browser.
   * Defaults to "mooneazy.apk".
   */
  fileName?: string;

  /**
   * Button text.
   * Defaults to "Download APK".
   */
  text?: string;

  /**
   * Optional custom click handler.
   */
  onPress?: () => void;

  /**
   * Optional style overrides for the button container.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Optional style overrides for the text.
   */
  textStyle?: StyleProp<TextStyle>;
}

/**
 * Clean SVG Download Icon
 */
function DownloadIcon({ color = C.dark, size = 16 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3V15M12 15L7.5 10.5M12 15L16.5 10.5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4 17V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * DownloadButton
 *
 * Exclusively renders on Web (`Platform.OS === 'web'`).
 * Returns `null` on iOS and Android.
 * Contains only the download SVG icon and the "Download APK" text.
 */
export function DownloadButton({
  downloadUrl = "https://expo.dev/artifacts/eas/faXXcb2KUjDk4vmA_dbsHyE-VrtOJU554RsJ4fZtpKQ.apk",
  fileName = "mooneazy.apk",
  text = "Download APK",
  onPress,
  style,
  textStyle,
}: DownloadButtonProps) {
  // Never render on iOS or Android
  if (Platform.OS !== "web") {
    return null;
  }

  const [isHovered, setIsHovered] = useState(false);

  const handleDownload = async () => {
    if (onPress) {
      onPress();
      return;
    }

    if (!downloadUrl) return;

    try {
      if (typeof window !== "undefined" && typeof document !== "undefined") {
        const anchor = document.createElement("a");
        anchor.href = downloadUrl;
        if (fileName) {
          anchor.download = fileName;
        }
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      } else {
        await Linking.openURL(downloadUrl);
      }
    } catch (err) {
      console.error("[DownloadButton] Download error:", err);
    }
  };

  return (
    <Pressable
      onPress={handleDownload}
      onHoverIn={() => setIsHovered(true)}
      onHoverOut={() => setIsHovered(false)}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        style,
      ]}
    >
      <LinearGradient
        colors={[C.neon, C.purple]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.gradient,
          isHovered && styles.gradientHovered,
        ]}
      >
        <DownloadIcon color={C.dark} size={18} />
        <Text style={[styles.text, textStyle]}>{text}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    ...Platform.select({
      web: { cursor: "pointer" },
      default: {},
    }),
  } as ViewStyle,

  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },

  gradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },

  gradientHovered: {
    shadowColor: C.neon,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },

  text: {
    fontFamily: "Outfit-Bold",
    fontSize: 12,
    fontWeight: "700",
    color: C.dark,
    letterSpacing: 0.8,
  },
});

export default DownloadButton;
