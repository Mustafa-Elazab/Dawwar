import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

let baseWidth = 430;
let baseHeight = 932;

export const ResponsiveDimensions = {
  setBaseDimensions: (dimensions: { width: number; height: number }) => {
    baseWidth = dimensions.width;
    baseHeight = dimensions.height;
  },

  // Scale based on width
  scale: (size: number) => {
    const scale = SCREEN_WIDTH / baseWidth;
    return size * scale;
  },
  s: (size: number) => ResponsiveDimensions.scale(size),

  // Scale based on height
  verticalScale: (size: number) => {
    const scale = SCREEN_HEIGHT / baseHeight;
    return size * scale;
  },
  vs: (size: number) => ResponsiveDimensions.verticalScale(size),

  // Moderate scale - scale but limit the scaling factor
  moderateScale: (size: number, factor: number = 0.5) => {
    const scale = SCREEN_WIDTH / baseWidth;
    return size + (scale - 1) * size * factor;
  },
  ms: (size: number, factor?: number) =>
    ResponsiveDimensions.moderateScale(size, factor),

  // Moderate vertical scale
  moderateVerticalScale: (size: number, factor: number = 0.5) => {
    const scale = SCREEN_HEIGHT / baseHeight;
    return size + (scale - 1) * size * factor;
  },
  mvs: (size: number, factor?: number) =>
    ResponsiveDimensions.moderateVerticalScale(size, factor),

  // Percentage width
  percentWidth: (percent: number) => {
    return (SCREEN_WIDTH * percent) / 100;
  },
  pw: (percent: number) => ResponsiveDimensions.percentWidth(percent),

  // Percentage height
  percentHeight: (percent: number) => {
    return (SCREEN_HEIGHT * percent) / 100;
  },
  ph: (percent: number) => ResponsiveDimensions.percentHeight(percent),
};

