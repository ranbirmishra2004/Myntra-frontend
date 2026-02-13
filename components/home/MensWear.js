import React from 'react';
import HorizontalImageFeed from './HorizontalImageFeed';
import ImageAssets from '../../utils/imageAssets';

const MensWear = ({ navigation }) => {
  const data = Object.keys(ImageAssets.MensWear).map((key, index) => ({
    id: `men-${index}`,
    image: ImageAssets.MensWear[key],
  }));

  return (
    <HorizontalImageFeed
      navigation={navigation}
      title="Top Picks for Men"
      data={data}
    />
  );
};

export default MensWear;
