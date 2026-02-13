import React from 'react';
import HorizontalImageFeed from './HorizontalImageFeed';
import ImageAssets from '../../utils/imageAssets';

const NewArrivals = ({ navigation }) => {
  const data = Object.keys(ImageAssets.NewArrivals).map((key, index) => ({
    id: `newArr-${index}`,
    image: ImageAssets.NewArrivals[key],
  }));

  return (
    <HorizontalImageFeed
      navigation={navigation}
      title="Fresh New Arrivals"
      data={data}
    />
  );
};

export default NewArrivals;
