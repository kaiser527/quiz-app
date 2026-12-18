import { colors } from "@/constants/tokens";
import { getSeconds } from "@/utils/mapping";
import { FontAwesome6 } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface IProps {
  uri: string;
}

const QuestionAudioPlayer = ({ uri }: IProps) => {
  const player = useAudioPlayer(uri, {
    updateInterval: 250,
  });

  const status = useAudioPlayerStatus(player);

  const togglePlay = () => {
    if (status.playing) {
      player.pause();
      return;
    }

    if (status.duration > 0 && status.currentTime >= status.duration - 0.1) {
      player.seekTo(0);
    }

    player.play();
  };

  const handleSeek = (value: number) => {
    player.seekTo(value);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.iconContainer}>
          <FontAwesome6 name="headphones" size={16} color={colors.primary} />
        </View>

        <View style={styles.info}>
          <Text style={styles.title}>Listening</Text>

          <Text style={styles.subtitle}>Listen carefully before answering</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={togglePlay}
          style={styles.playButton}
        >
          <FontAwesome6
            name={status.playing ? "pause" : "play"}
            size={15}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={Math.max(status.duration, 0)}
        value={Math.min(status.currentTime, status.duration || 0)}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.maximumTrackTintColor}
        thumbTintColor={colors.primary}
        onSlidingComplete={handleSeek}
        disabled={!status.isLoaded || status.duration <= 0}
      />

      <View style={styles.timeRow}>
        <Text style={styles.time}>{getSeconds(status.currentTime)}</Text>

        <Text style={styles.time}>{getSeconds(status.duration)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(252,60,68,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },

  info: {
    flex: 1,
    marginLeft: 11,
  },

  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },

  subtitle: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 3,
  },

  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  slider: {
    width: "100%",
    height: 32,
    marginTop: 8,
  },

  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  time: {
    color: colors.textMuted,
    fontSize: 11,
    fontVariant: ["tabular-nums"],
  },
});

export default QuestionAudioPlayer;
