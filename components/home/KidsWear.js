import React from 'react';
import HorizontalImageFeed from './HorizontalImageFeed';
import ImageAssets from '../../utils/imageAssets';

const KidsWear = ({ navigation }) => {
  const data = Object.keys(ImageAssets.KidsWear).map((key, index) => ({
    id: `kids-${index}`,
    image: ImageAssets.KidsWear[key],
  }));

  return (
    <HorizontalImageFeed
      navigation={navigation}
      title="Cute & Comfy for Kids"
      data={data}
    />
  );
};

export default KidsWear;
