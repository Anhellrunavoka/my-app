import React from 'react';
import { View } from 'react-native';

const Separator = ({ height = 15 }: { height?: number }) => {
    return (
        <View style={{height:height}}></View>
    );
}

export default Separator;
