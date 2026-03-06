import { StyleSheet, Text, View, Image, Pressable, ScrollView} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import RatingsScreen from './Rating';

const HomeScreen = ({navigation}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  return (
    <SafeAreaView style = {styles.container}>
      <ScrollView contentContainerStyle = {styles.scrollContainer}>
        <View style = {styles.card}>
          <Text style ={styles.textheader}>FIFA BALLOND'OR 2026</Text>
          <Image 
          style = {styles.image}
          source = {{uri: "https://assets.goal.com/images/v3/blte8393ee363c1fd28/NEW%20Ballon%20d_Or%20Power%20Rankings%20(1).jpg?auto=webp&format=pjpg&width=1920&quality=60"}}/>
        
            <Text style = {styles.textfooter}> Ballon d'OR 2026 Power Rankings: Harry Kane remains out in front as Erling Haaland gets back to his best
            and Vinicius Jr belatedly makes his mark for Real Madrid.
            </Text>
            {isExpanded && (
              <View style = {styles.expandedArea}>
                  <Text style = {styles.expandedText}> 
                    • Michael Olise(Bayern Munich) scored 15 goals and 26 assists in 2025/26 season. He is in 5th postion in Fifa Ballond'or Power Rankings.{'\n\n'}
                    • Lamine Yamal(FC Barcelona) scored 16 goals and 16 assists in 2025/26 season. He is in 4th postion in Fifa Ballond'or Power Rankings. {'\n\n'}
                    • Kylian Mbappe(Real Madrid) scored 43 goals and 9 assists in 2025/26 season. He is in 3rd postion in Fifa Ballond'or Power Rankings. {'\n\n'}
                    • Erling Haaland(Manchester City) scored 42 goals and 9 assists in 2025/26 season. He is in 2nd postion in Fifa Ballond'or Power Rankings. {'\n\n'}
                    • Harry Kane(Bayern Munich) scored 48 goals and 5 assists in 2025/26 season. He is in 1st postion in Fifa Ballond'or Power Rankings.
                  </Text>
              </View>
            )}
            <View style = {{flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: 10}}>
              <Pressable style = {({pressed}) => ({backgroundColor: pressed ? '#006400': 'green', width: 120 , height: 45, justifyContent: "center" , alignItems: "center", margin:20, padding: 10, borderRadius: 25, opacity: pressed ? 0.8 : 1, marginHorizontal: 5,})}
                              onPress={() => setIsExpanded(!isExpanded)}>
                <Text style = {{color: 'white',fontSize: 13, fontWeight: 'bold'}}>{isExpanded ? 'Show Less ▲' : 'Read More ▼'}</Text>
              </Pressable>
              <Pressable style = {({pressed}) => ({backgroundColor: pressed ? 'purple' : 'blue', width: 120, height: 45, justifyContent: "center", alignItems: "center", margin: 20, padding: 10, borderRadius: 25, opacity: pressed ? 0.8 : 1, marginHorizontal: 5,})}
                                                  onPress = {() => navigation.navigate('Ratings')}>
                <Text style = {{color: 'white', fontSize: 13, fontWeight: 'bold'}}>View Ratings</Text>
              </Pressable>
            </View>
        </View>
      </ScrollView>
      
    </SafeAreaView>
  )
}

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name = "Home" component={HomeScreen} options={{title: "Ballond'or 2026", headerStyle:{backgroundColor: '#16f071'} }} />
        <Stack.Screen name = "Ratings" component={RatingsScreen} options={{title: "Ballond'or 2026 Ratings", headerStyle:{backgroundColor: '#16f071'} }} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'flex-start',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 20,
  },
  card: {
    alignItems: 'center',
    width: 350,
    maxWidth: 400,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  textheader: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  textfooter: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    lineHeight: 24,
    color: 'black',
    paddingHorizontal: 10,
    textAlign: 'center',
  },
  image: {
    width: 300,
    height: 200,
  },
  expandedArea: {
    marginTop: 15,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    width: '100%',
  },
  expandedText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  }
})

export default App