import { colors, quizTypeColors } from "@/constants/tokens";
import { IPoint } from "@/types/backend";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const PerformanceCard = ({ points }: { points: IPoint[] }) => {
  const chartHeight = 170;
  const chartTopOffset = 6;

  const getY = (score: number) => {
    return chartTopOffset + chartHeight - (score / 100) * chartHeight;
  };

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Performance</Text>
          <Text style={styles.sectionSubtitle}>
            Last {points.length} quizzes
          </Text>
        </View>
        <Ionicons name="trending-up-outline" size={20} color={colors.primary} />
      </View>

      <View style={styles.chartCard}>
        <View style={styles.chartGrid}>
          {[100, 75, 50, 25, 0].map((value) => (
            <View
              key={value}
              style={[
                styles.gridRow,
                {
                  top: chartHeight - (value / 100) * chartHeight,
                },
              ]}
            >
              <Text style={styles.axisLabel}>{value}</Text>

              <View style={styles.gridLine} />
            </View>
          ))}
        </View>

        <View style={[styles.chartArea, { height: chartHeight }]}>
          {points.map((point, index) => {
            const left =
              points.length === 1 ? 50 : (index / (points.length - 1)) * 100;

            const top = getY(point.score ?? 0);

            return (
              <View
                key={point.quizId + index}
                style={[
                  styles.chartPointWrapper,
                  {
                    left: `${left}%`,
                    top,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.pointScore,
                    {
                      color: quizTypeColors[point.type],
                    },
                  ]}
                >
                  {Math.round(point.score ?? 0)}
                </Text>

                <View
                  style={[
                    styles.chartPoint,
                    {
                      backgroundColor: quizTypeColors[point.type],
                    },
                  ]}
                />
              </View>
            );
          })}

          {points.slice(0, -1).map((point, index) => {
            const next = points[index + 1];

            const x1 =
              points.length === 1 ? 50 : (index / (points.length - 1)) * 100;

            const x2 =
              points.length === 1
                ? 50
                : ((index + 1) / (points.length - 1)) * 100;

            const y1 = getY(point.score ?? 0);
            const y2 = getY(next.score ?? 0);

            // Actual chart width.
            const chartWidth = 280;

            const dx = ((x2 - x1) / 100) * chartWidth;
            const dy = y2 - y1;

            const width = Math.sqrt(dx * dx + dy * dy);
            const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

            // Split the line in half
            const halfWidth = width / 2;

            return (
              <View
                key={`${index}-${next.quizId}`}
                style={{
                  position: "absolute",
                  left: `${x1}%`,
                  top: y1,
                  width: halfWidth,
                  height: 2,
                  backgroundColor: quizTypeColors[point.type],
                  transformOrigin: "left center",
                  transform: [
                    {
                      rotate: `${angle}deg`,
                    },
                  ],
                  zIndex: 1,
                }}
              >
                <View
                  style={{
                    position: "absolute",
                    left: "100%",
                    top: 0,
                    width: halfWidth,
                    height: 2,
                    backgroundColor: quizTypeColors[next.type],
                    transformOrigin: "left center",
                  }}
                />
              </View>
            );
          })}
        </View>

        <View style={styles.legend}>
          {Object.entries(quizTypeColors).map(([type, color]) => (
            <View key={type} style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  {
                    backgroundColor: color,
                  },
                ]}
              />

              <Text style={styles.legendText}>{type}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: "#666",
    fontSize: 11,
    marginTop: 3,
  },

  chartCard: {
    backgroundColor: "#181818",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#292929",
    padding: 15,
  },

  chartArea: {
    position: "relative",
    marginLeft: 30,
    marginRight: 8,
  },

  chartGrid: {
    position: "absolute",
    left: 10,
    right: 0,
    top: 15,
  },

  gridRow: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
  },

  axisLabel: {
    width: 27,
    color: "#555",
    fontSize: 9,
  },

  gridLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#242424",
  },

  chartPointWrapper: {
    position: "absolute",
    width: 40,
    height: 40,
    marginLeft: -20,
    marginTop: -20,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3,
  },

  chartPoint: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#181818",
  },

  pointScore: {
    position: "absolute",
    bottom: 25,
    fontSize: 10,
    fontWeight: "800",
    minWidth: 30,
    textAlign: "center",
  },

  chartConnection: {
    position: "absolute",
    height: 2,
    transformOrigin: "left center",
    zIndex: 1,
  },

  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginTop: 14,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  legendText: {
    color: "#777",
    fontSize: 9,
    fontWeight: "600",
  },
});

export default PerformanceCard;
