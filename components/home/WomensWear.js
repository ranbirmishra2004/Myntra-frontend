import React from 'react';
import HorizontalImageFeed from './HorizontalImageFeed';
import ImageAssets from '../../utils/imageAssets';

const WomensWear = ({ navigation }) => {
  const data = Object.keys(ImageAssets.WomensWear).map((key, index) => ({
    id: `women-${index}`,
    image: ImageAssets.WomensWear[key],
  }));

  return (
    <HorizontalImageFeed
      navigation={navigation}
      title="Stunning Styles for Women"
      data={data}
    />
  );
};

export default WomensWear;
