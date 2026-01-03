import { View, Text, Dimensions, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

// ShimmerComponent.js me
const ShimmerComponent = ({ img, width, height }) => {
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const image = Image.prefetch(img);
    Promise.all([image])
      .then(() => setIsLoading(false))
      .catch(() => setIsLoading(false));
  }, [img]);

  return (
    <ShimmerPlaceholder
      autoRun={true}
      visible={!isLoading}
      style={{ width: width, height: height }}
    >
      <Image
        source={{ uri: img }}
        style={{ width: width, height: height, borderRadius: 5 }}
      />
    </ShimmerPlaceholder>
  )
}


export default ShimmerComponent