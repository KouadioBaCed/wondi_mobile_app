import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Polyline, Stop } from 'react-native-svg';
import { colors } from '../theme/colors';

interface Props {
  data: number[];
  labels: string[];
  width: number;
  height: number;
  stroke?: string;
  fillFrom?: string;
  fillTo?: string;
}

export default function SimpleLineChart({
  data,
  labels,
  width,
  height,
  stroke = colors.primaryDeep,
  fillFrom = 'rgba(108,99,255,0.25)',
  fillTo = 'rgba(108,99,255,0)',
}: Props) {
  const padL = 8;
  const padR = 8;
  const padT = 12;
  const padB = 24;
  const w = width - padL - padR;
  const h = height - padT - padB;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((v, i) => {
    const x = padL + (w * i) / Math.max(data.length - 1, 1);
    const y = padT + h - ((v - min) / range) * h;
    return { x, y };
  });

  const line = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `M ${points[0].x},${padT + h} L ${line
    .split(' ')
    .join(' L ')} L ${points[points.length - 1].x},${padT + h} Z`;

  return (
    <View style={{ width }}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={fillFrom} />
            <Stop offset="1" stopColor={fillTo} />
          </LinearGradient>
        </Defs>
        <Path d={area} fill="url(#fill)" />
        <Polyline
          points={line}
          fill="none"
          stroke={stroke}
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={4} fill={colors.white} stroke={stroke} strokeWidth={2} />
        ))}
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
    justifyContent: 'space-between',
    marginTop: -18,
  },
  label: { fontSize: 11, color: colors.gray500, fontWeight: '500' },
});
