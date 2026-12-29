import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { DownloadButton } from "../ui/DownloadButton";
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Mask,
  Rect,
  Text as SvgText,
} from "react-native-svg";

import RocketLogo from "./RocketLogo";
import { C } from "../../theme/colors";


export function SVGHeader() {
    return (
        <View style={styles.container}>
            {/* <RocketLogo /> */}
            <View style={styles.titleRow}>
                <View style={styles.titleColumn}>
                    <Svg width={280} height={40}>
                        <Defs>
                            <SvgLinearGradient
                                id="titleGradient"
                                x1="0%"
                                y1="0%"
                                x2="100%"
                                y2="100%"
                            >
                                <Stop offset="0%" stopColor={C.neon} />
                                <Stop offset="100%" stopColor={C.purple} />
                            </SvgLinearGradient>

                            <Mask id="textMask">
                                <Rect
                                    width="100%"
                                    height="100%"
                                    fill="black"
                                />

                                <SvgText
                                    x="140"
                                    y="29"
                                    textAnchor="middle"
                                    fill="white"
                                    fontFamily="Orbitron-Black"
                                    fontSize="26"
                                    fontWeight="900"
                                    letterSpacing="6"
                                >
                                    MOON EAZY
                                </SvgText>
                            </Mask>
                        </Defs>

                        <Rect
                            width="100%"
                            height="100%"
                            fill="url(#titleGradient)"
                            mask="url(#textMask)"
                        />
                    </Svg>

                    <Text style={styles.tagline}>
                        Free Signals and Alerts.
                    </Text>
                </View>

                <DownloadButton style={styles.downloadBtn} />
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        paddingTop: 48,
        paddingBottom: 24,
        paddingHorizontal: 24,
    },

    titleRow: {
        marginTop: 14,
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: 16,
        flexWrap: "wrap",
    },

    titleColumn: {
        width: 280,
        alignItems: "flex-start",
    },

    downloadBtn: {
        marginTop: 2,
    },

    tagline: {
        marginTop: 6,
        fontSize: 10,
        letterSpacing: 4,
        color: C.muted,
        fontFamily: "Outfit-Regular",
        textAlign: "left",
        paddingLeft: 35,
    },
});
