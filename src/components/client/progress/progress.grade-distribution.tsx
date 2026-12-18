import { colors } from "@/constants/tokens";
import { IGradeDistribution } from "@/types/backend";
import { getGradeStyle } from "@/utils/mapping";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path, Text as SvgText } from "react-native-svg";

interface GradeDistributionCardProps {
  data: IGradeDistribution[];
}

const GRADE_LABELS: Record<string, string> = {
  A: "Excellent",
  B: "Good",
  C: "Average",
  D: "Needs improvement",
  F: "Failed",
};

const SIZE = 190;
const CENTER = SIZE / 2;
const RADIUS = 82;

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angle: number
) {
  const radians = (angle * Math.PI) / 180;

  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

function createSlicePath(startAngle: number, endAngle: number) {
  const start = polarToCartesian(CENTER, CENTER, RADIUS, startAngle);

  const end = polarToCartesian(CENTER, CENTER, RADIUS, endAngle);

  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${CENTER} ${CENTER}`,
    `L ${start.x} ${start.y}`,
    `A ${RADIUS} ${RADIUS} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

const GradeDistributionCard = ({ data }: GradeDistributionCardProps) => {
  const grades = useMemo(() => {
    const counts = new Map(
      data.map((item) => [item.grade.toUpperCase(), item.count])
    );
    return ["A", "B", "C", "D", "F"].map((grade) => ({
      grade,
      count: counts.get(grade) ?? 0,
      color: getGradeStyle(grade).color,
      label: GRADE_LABELS[grade],
    }));
  }, [data]);

  const total = grades.reduce((sum, item) => sum + item.count, 0);

  const slices = useMemo(() => {
    if (total === 0) return [];

    let currentAngle = -90;

    return grades
      .filter((item) => item.count > 0)
      .map((item) => {
        const sweepAngle = (item.count / total) * 360;
        const startAngle = currentAngle;
        const endAngle = currentAngle + sweepAngle;

        currentAngle = endAngle;

        return {
          ...item,
          startAngle,
          endAngle,
        };
      });
  }, [grades, total]);

  const getSliceLabelPosition = (startAngle: number, endAngle: number) => {
    const midAngle = (startAngle + endAngle) / 2;
    const labelRadius = RADIUS * 0.63;
    const position = polarToCartesian(CENTER, CENTER, labelRadius, midAngle);

    return position;
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Grade distribution</Text>
          <Text style={styles.subtitle}>Your quiz results by grade</Text>
        </View>

        <View style={styles.totalBadge}>
          <Text style={styles.totalNumber}>{total}</Text>
          <Text style={styles.totalLabel}>QUIZZES</Text>
        </View>
      </View>

      {total === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No grades yet</Text>
          <Text style={styles.emptyText}>
            Complete a quiz to see your grade distribution.
          </Text>
        </View>
      ) : (
        <View style={styles.chartContent}>
          <View style={styles.chartWrap}>
            <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
              {slices.length === 1 ? (
                <Circle
                  cx={CENTER}
                  cy={CENTER}
                  r={RADIUS}
                  fill={slices[0].color}
                />
              ) : (
                slices.map((slice) => (
                  <Path
                    key={slice.grade}
                    d={createSlicePath(slice.startAngle, slice.endAngle)}
                    fill={slice.color}
                    stroke={colors.background}
                    strokeWidth={2}
                  />
                ))
              )}

              {slices.map((slice) => {
                const percentage = (slice.count / total) * 100;

                // Skip labels on very small slices to prevent overlap.
                if (percentage < 5) return null;

                const position = getSliceLabelPosition(
                  slice.startAngle,
                  slice.endAngle
                );

                return (
                  <SvgText
                    key={`label-${slice.grade}`}
                    x={position.x}
                    y={position.y}
                    fill="#FFFFFF"
                    fontSize={12}
                    fontWeight="700"
                    textAnchor="middle"
                    alignmentBaseline="middle"
                  >
                    {`${percentage.toFixed(0)}%`}
                  </SvgText>
                );
              })}
            </Svg>
          </View>
          <View style={styles.legend}>
            {grades
              .filter((item) => item.count > 0)
              .map((item) => (
                <View key={item.grade} style={styles.legendItem}>
                  <View style={[styles.dot, { backgroundColor: item.color }]} />
                  <Text style={styles.grade}>{item.grade}</Text>
                  <Text style={styles.gradeLabel} numberOfLines={1}>
                    {item.label}
                  </Text>
                </View>
              ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#181818",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },

  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
  },

  subtitle: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 5,
  },

  totalBadge: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
  },

  totalNumber: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
  },

  totalLabel: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: "700",
    marginTop: 2,
    letterSpacing: 0.8,
  },

  chartContent: {
    alignItems: "center",
  },

  chartWrap: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },

  legend: {
    width: "100%",
    gap: 15,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  dot: {
    width: 11,
    height: 11,
    borderRadius: 4,
  },

  grade: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800",
    width: 16,
  },

  gradeLabel: {
    color: colors.textMuted,
    fontSize: 12,
    flex: 1,
  },

  gradeStats: {
    alignItems: "flex-end",
  },

  percentage: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },

  count: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 3,
  },

  empty: {
    alignItems: "center",
    paddingVertical: 30,
  },

  emptyTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },

  emptyText: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
  },
});

export default GradeDistributionCard;
