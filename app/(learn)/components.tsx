import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View ,Text, Pressable, FlatList} from 'react-native';
import{globalStyles} from"../../global/globalStyles";
import Separator from "@/components/ui/Separator";
import Button from '@/components/Button';
const products = [
  {
    id: 1,
    name: "Ноутбук Lenovo IdeaPad 5",
    price: 28999,
    currency: "UAH",
    category: "electronics",
    inStock: true,
    quantity: 12
  },
  {
    id: 2,
    name: "Смартфон Samsung Galaxy S24",
    price: 35999,
    currency: "UAH",
    category: "electronics",
    inStock: true,
    quantity: 7
  },
  {
    id: 3,
    name: "Навушники Sony WH-1000XM5",
    price: 14999,
    currency: "UAH",
    category: "audio",
    inStock: false,
    quantity: 0
  },
  {
    id: 4,
    name: "Мишка Logitech MX Master 3S",
    price: 4999,
    currency: "UAH",
    category: "accessories",
    inStock: true,
    quantity: 25
  },
  {
    id: 5,
    name: "Клавіатура Keychron K2",
    price: 3899,
    currency: "UAH",
    category: "accessories",
    inStock: true,
    quantity: 14
  }
];
const Components = () => {
    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Components</Text>
             <Link href="/" style={globalStyles.link}>Home</Link>
            <Separator/>
            <FlatList
            data={products}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>(
                <View style={{marginBottom:10}}>
                    <Text >Brgdrrdhgr</Text>
                </View>
            )}/>
            <Button >Login</Button>
            <Button variant="secondary">Login</Button>
            <Button size="lg"  hitSlop={10}>Login</Button>
        </View>
    );
}

const styles = StyleSheet.create({
    base:{
        backgroundColor:"turquoise",
        paddingVertical:10,
        paddingHorizontal:20,
        borderRadius:6
    },
    text:{
       color:"white" ,
       textAlign:"center",
       fontWeight:"bold"
    },
    pressed:{
        backgroundColor:"#2e14a1",
    }
})

export default Components;
