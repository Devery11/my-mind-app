import Svg, { Path } from "react-native-svg";
import {View} from "react-native";
import { ICONS, type IconName } from "./registry";

type Icon = {
  name: IconName;
  size?: number;
  color?: string;
  stroke?: string;
  strokeWidth?: number;
  accessibilityLabel?: string;
};

export default function Icon ({ name, size = 17, color = "#fff", accessibilityLabel }: Icon) {
  const { d, viewBox } = ICONS[name];

  return (
    <View style={[
      { flex:1, alignItems: 'center', justifyContent: 'center' },
    ]}>
      <Svg
        style={{ alignSelf: 'center' }}
        width={size}
        height={size}
        viewBox={viewBox}
        accessibilityLabel={accessibilityLabel ?? name}
      >
        <Path d={d}
          fill={color} />
      </Svg>
    </View>
  );
}
