import React from 'react';
import { StyleSheet, Text, View,Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const City = () => {
    return (
        <SafeAreaView style={{flex:1}}>
            <ScrollView style={styles.listTextContainer}>
                <Text style={styles.itemTitle}>My city</Text>
                <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFz5fYgrepcP696Zm4ZtlldGLC6hEr83HUhDcUWJoyK2l-Rqp2YrkMskunDA_R5Hy-722xpQrOgG2-ZhAuOhuQ1aBRtwaf4jp3tfRNlNQKmg&s=10"}}
                style={{width:200,height:200}}
                resizeMode="cover"/>
            <Text>
                Кіт[1][2][3] (Felis) — рід хижих ссавців родини котових (Felidae). У деяких старіших системах класифікації до нього зараховували всіх представників малих кішок (Felinae), проте зараз безпосередньо до роду відносяться лише кілька видів невеликих тварин, що мешкають у Євразії та Африці.
                Найвідомішим представником цього роду є свійський кіт — підвид кота степового.
                За розміром найменшим представником роду є вид мураховий тигр довжина тіла і голови якого становить від 38 до 44 см. Найбільшим є кіт очеретяний із довжиною тіла і голови від 62 до 76 см[4]. Види котів (Felis) мешкають у широкому різновиді природних середовищ, від болотяних до пустель, і харчуються здебільшого малими мишоподібними, птахами й іншими дрібними тваринами.
                Генетичні дослідження показують, що Кіт (Felis), Манул (Otocolobus) і Азійський кіт (Prionailurus) походять від Євразійського прародителя, що існував близько 6,2 мільйонів років тому, і що види Котів розділилися від 3,04 до 0.99 мільйонів років тому[5][6].
            </Text>
            <View style={styles.listItem}>
          <Text style={styles.listIcon}>🏝️</Text>
          <View style={styles.listTextContainer}>
            <Text style={styles.itemTitle}>Острів Хортиця</Text>
            <Text style={styles.itemDescription}>Серце українського козацтва та найбільший острів на Дніпрі, що вражає своєю унікальною природою та історико-культурним комплексом.</Text>
          </View>
        </View>

        <View style={styles.listItem}>
          <Text style={styles.listIcon}>⚡</Text>
          <View style={styles.listTextContainer}>
            <Text style={styles.itemTitle}>ДніпроГЕС</Text>
            <Text style={styles.itemDescription}>Велична гідроелектростанція, яка є символом індустріальної епохи та створює неймовірний панорамний вигляд у вечірній час.</Text>
          </View>
        </View>

        <View style={styles.listItem}>
          <Text style={styles.listIcon}>🌳</Text>
          <View style={styles.listTextContainer}>
            <Text style={styles.itemTitle}>Дубовий Гай</Text>
            <Text style={styles.itemDescription}>Центральний парк культури та відпочинку, де можна прогулятися серед вікових дубів та насолодитися спокоєм біля водойм.</Text>
            </View>
        </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
    flex: 1,
    backgroundColor: '#121214',
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#bb86fc',
    marginBottom: 15,
  },
  mainImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#e1e1e6',
    lineHeight: 24,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#03dac6',
    marginBottom: 15,
  },
  listItem: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  listIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  listTextContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff79c6',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: '#a9a9b3',
    lineHeight: 20,
  }
})

export default City;
