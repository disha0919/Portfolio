import { StyleSheet, Text, ScrollView, View } from 'react-native'
import React from 'react'
import ImageContainer from './src/components/ImageContainer'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Objective from './src/components/Objective'
import KeySkill from './src/components/KeySkill'
import SocialLinks from './src/components/SocialLinks'

 function App() {
  return (
    <LinearGradient 
      colors={['#d64f4fff', '#030710ff', '#192f6a']} 
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      style={styles.bodyContainer}>
      
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView>
          <ImageContainer />
          <Objective/>
          <KeySkill/>
          <SocialLinks/>        </ScrollView>
      </SafeAreaView>

    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  bodyContainer: {
    flex: 1,
  },
})

export default App;
