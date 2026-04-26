import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { colors } from '../theme/colors';

interface Props {
  data: number[];
  labels: string[];
  width: number;
  height: number;
}

export default function SimpleBarChart({ data, labels, width, height }: Props) {
  const padL = 8;
  const padR = 8;
  const padT = 12;
  const padB = 26;
  const w = width - padL - padR;
  const h = height - padT - padB;

  const max = Math.max(...data);
  const barW = (w / data.length) * 0.55;
  const gap = (w / data.length) - barW;

  return (
    <View style={{ width }}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#8E7CFF" />
            <Stop offset="1" stopColor="#6C63FF" />
          </LinearGradient>
        </Defs>
        {data.map((v, i) => {
          const barH = (v / max) * h;
          const x = padL + i * (barW + gap) + gap / 2;
          const y = padT + h - barH;
          return (
            <Rect
              key={i}
              x={x}
              y={y}
              width={barW}
              height={barH}
              rx={6}
              ry={6}
              fill="url(#bar)"
            />
          );
        })}
      </Svg>
      <View style={[styles.labels, { width, paddingHorizontal: padL }]}>
        {labels.map((l, i) => (
          <Text key={i} style={styles.label}>
            {l}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: -22,
  },
  label: { fontSize: 11, color: colors.gray500, fontWeight: '500' },
});
