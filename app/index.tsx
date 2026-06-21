import {Link} from "expo-router";
import { Text, View,StyleSheet ,Image} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import{globalStyles} from"../global/globalStyles";
export default function Index() {
  return (
    <SafeAreaView style={{flex:1}}>
      <View
        style={
          [globalStyles.container]}>
            <Image source={require("../assets/images/react-logo.png")} />
        <Text style={globalStyles.title}>My App</Text>
        <Text style={ globalStyles.subtitle}>Welcome to my app!</Text>
        <View style={globalStyles.gap}/>
        <Link href="/city" style={globalStyles.link}>Go to city</Link>
        <Link href="/components" style={globalStyles.link}>Go to components</Link>
        <Link href="/about" style={globalStyles.link}>Go to about</Link>
        <Link href="/dashboard" style={globalStyles.link}>Go to dashboard</Link>
      </View>
    </SafeAreaView>
  );
}
export const styles =StyleSheet.create({ 
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }
  });
 
