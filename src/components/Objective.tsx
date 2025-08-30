import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'


export default function Objective() {
  return (
    <View style={styles.container}>
        <LinearGradient 
                     colors={['#475373ff', '#26375fff', '#1f2e57ff']} 
                       start={{ x: 1, y: 0 }}
                       end={{ x: 1, y: 1 }}
                       style={styles.objectivBody}
                     >
                      <View>
                       <Text style={styles.HeadingText}>Career Objective</Text>
                       <Text style={styles.paragraph}>Seeking an opportunity to gain hands-on experience in a dynamic company, apply my technical skills in web development, and enhance my problem-solving abilities through real-world projects.</Text>
                      </View>
        </LinearGradient>
    </View>
    
  )
}

const styles = StyleSheet.create({
  container: {
        flex: 1,
        marginTop: 20,
        alignItems: 'center',
        
     },
objectivBody: {     
        flex: 1,
        height: 190,
        width: 350,
        backgroundColor: '#444763ef',
        // justifyContent: 'center',
        alignItems:'flex-start',
        borderRadius: 20,
        // paddingLeft:20,
        // paddingRight:20,
        
    },
    HeadingText: {
        color: 'white',
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 10,
        paddingLeft:10,
    },
    paragraph: {
        color: 'white',
        fontSize: 18,
        paddingLeft:10,
        paddingRight:10,
        marginTop:10,
      }
})