import { View, Text, Dimensions, Image} from 'react-native'
import React, {useState, useEffect} from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerComponent = (props) => {
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
    const deviceWidth = Dimensions.get('window').width;
    const wid90 = (deviceWidth * 90) / 100;
    const desiredWidth = wid90 / 4;
    const img = props.img;
    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
        const image = Image.prefetch(img);
        Promise.all([image])
          .then(() => {
            setIsLoading(false);
          })
          .catch(error => {
            console.error('Error prefetching image:', error);
            setIsLoading(false); 
          });
      }, [img]);


    return (


       
            <ShimmerPlaceholder
                autoRun={true}
                visible={!isLoading}
                style={{ height: desiredWidth, width: desiredWidth }}
                // shimmerColors={['#3baedb', '#60db3b', '#3baedb']}
            >
                <Image
                    source={{ uri: img }}
                    style={{ height: desiredWidth, width: desiredWidth, borderColor: 'black', borderWidth: 1 }}
                />
            </ShimmerPlaceholder>


            
      


    )
}

export default ShimmerComponent