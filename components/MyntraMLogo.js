import React from 'react';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

const MyntraMLogo = ({ size = 24, color = '#ff3f6c' }) => {
  // This is a generic 'M' shape. A real Myntra logo would require specific path data.
  // The user should replace this path data with the actual Myntra 'M' SVG path.
  const myntraMPath = "M11.3,2.4c-0.3,0-0.5,0.1-0.7,0.3L2.4,11.3c-0.4,0.4-0.4,1,0,1.4s1,0.4,1.4,0l8.2-8.2l8.2,8.2c0.4,0.4,1,0.4,1.4,0s0.4-1,0-1.4L12,2.7C11.8,2.5,11.6,2.4,11.3,2.4z M4.5,13.4l-2.1,2.1c-0.4,0.4-0.4,1,0,1.4s1,0.4,1.4,0L6,14.8V22c0,0.6,0.4,1,1,1s1-0.4,1-1v-7.2l2.3,2.3c0.2,0.2,0.5,0.3,0.7,0.3s0.5-0.1,0.7-0.3l2.3-2.3V22c0,0.6,0.4,1,1,1s1-0.4,1-1v-7.2l2.1,2.1c0.4,0.4,1,0.4,1.4,0s0.4-1,0-1.4l-2.1-2.1V12h-2v1.4l-2.3,2.3c-0.4,0.4-1,0.4-1.4,0L9,13.4V12H7v1.4L4.5,13.4z"; 

  return (
    <Svg height={size} width={size} viewBox="0 0 24 24" fill="none">
      <Defs>
        <LinearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#ff3f6c" />
          <Stop offset="100%" stopColor="#FFA500" />
        </LinearGradient>
      </Defs>
      <Path d={myntraMPath} fill="url(#gradient)" />
    </Svg>
  );
};

export default MyntraMLogo;
