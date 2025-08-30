import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function KeySkill() {
  return (
      <View style={styles.container}>
        <View style={styles.keySkillBody}>
            <Text style={styles.headingText}>Key Skills</Text>
            <View style={styles.skillContainer}>
                 <Text style={styles.language}>C++</Text>
                <Text style={styles.language}>React Native</Text>
                <Text style={styles.language}>SQL</Text>
                <Text style={styles.language}>ReactJs</Text>
                <Text style={styles.language}>JavaScript</Text>
                <Text style={styles.language}>CSS</Text>
                <Text style={styles.language}>HTML</Text>
               </View>
                
            </View>
       </View>
  )
}

const styles = StyleSheet.create({
     container: {
        flex: 1,
        marginTop: 20,
        alignItems: 'center',   
     },
    keySkillBody: {
          flex: 1,
        height: 200,
        width: 350,
        // backgroundColor: '#444763ef',
        // justifyContent: 'center',
        alignItems:'flex-start',
        borderRadius: 20,
    },
    headingText: {
       color: 'white',
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 0,
        paddingLeft:10,
    },
    skillContainer: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
        marginLeft: 10,
        marginRight: 10,
        gap: 10,

    },
    language: {
        backgroundColor: '#4b5579ff',
        color: 'white',
        fontSize: 18,
        borderRadius: 10,
        paddingVertical: 7, 
        textAlign: 'center',  // centers text
        minWidth: 100,
    },
})