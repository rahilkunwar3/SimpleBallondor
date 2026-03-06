import { StyleSheet, Text, View, ScrollView,} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'

const RatingsScreen = () => {
    const players = [
        {rank: 1, name: "Harry Kane", club: "Bayern Munich", goals: 48, assists: 5},
        {rank: 2, name: "Erling Haaland", club: "Manchester City", goals: 42, assists: 9},
        {rank: 3, name: "Kylian Mbappé", club: "Real Madrid", goals: 43, assists: 9},
        {rank: 4, name: "Lamine Yamal", club: "FC Barcelona", goals: 16, assists: 16},
        {rank: 5, name: "Michael Olice", club: "Bayern Munich", goals: 15, assists: 26},
        {rank: 6, name: "Luiz Diaz", club: "Bayern Munich", goals: 21, assists: 17},
        {rank: 7, name: "Vitinha", club: "Paris Saint-Germain", goals: 6, assists: 10},
        {rank: 8, name: "Vinicius Jr", club: "Real Madrid", goals: 14, assists: 12},
        {rank: 9, name: "Declan Rice", club: "Arsenal", goals: 5, assists: 12},
        {rank: 10, name: "Lionel Messi", club: "Inter Miami", goals: 22, assists: 19},
        {rank: 11, name: "Gabriel Magalhaes", club: "Arsenal", goals: 4, assists: 4},
        {rank: 12, name: "Raphinha", club: "FC Barcelona", goals: 13, assists: 5},
        {rank: 13, name: "Cristiano Ronaldo", club: "Al Nassr", goals: 27, assists: 4},
        {rank: 14, name: "Pedri", club: "FC Barcelona", goals: 4, assists: 8},
        {rank: 15, name: "Martin Zubimendi", club: "Arsenal", goals: 7, assists: 4}
    ]
  return (
    <SafeAreaView style = {styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style = {styles.card}>
            <Text style = {styles.textheader}>FIFA BALLOND'OR POWER RANKING 2026</Text>
            <View style = {styles.powerRanking}>
                {players.map((player, index) => (
                    <Text key = {index} style = {styles.rankingItems}>
                        {player.rank}. {player.name} ({player.club}) - {player.goals} goals and {player.assists} assists
                    </Text>
                ))}
            </View>
            <Text style = {styles.ceremonyText} >Award Ceremony: October 26, 2026, Paris</Text>
          </View>
        </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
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
        elevation: 5
    },
    textheader: {
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    powerRanking: {
        width: '100%',
        marginBottom: 20,
    },
    rankingItems: {
        fontSize: 16,
        lineHeight: 30,
        paddingVertical: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    ceremonyText: {
        fontSize: 16,
        fontWeight: 'bold',
    }

})

export default RatingsScreen


