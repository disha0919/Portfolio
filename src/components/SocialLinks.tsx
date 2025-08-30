import { StyleSheet, Text, View,Linking,Image,TouchableOpacity } from 'react-native'

import React from 'react'

export default function SocialLinks() {
   function openWebsite(websiteLink: string) {
    Linking.openURL(websiteLink)
   }
  return (
    <View style={styles.container}>
      <Text style={styles.headingText}>SocialLinks</Text>
        <View style={styles.linkContainer}>

          <TouchableOpacity 
            onPress={()=>openWebsite('https://github.com/disha0919')}>
            <View style={[styles.card,styles.elevatedCard1,styles.linkCard]}>
            <Image
              source={{
                uri:'data:image/png;base64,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'
              }}
              style={styles.cardImage}
            />
            <View style={{flexDirection:'column'}}>
              <Text style={styles.github}>GitHub</Text>
            <Text style={styles.github}>@disha0919</Text>
            </View>
          </View>
          </TouchableOpacity>

          
          <TouchableOpacity 
            onPress={()=>openWebsite('https://www.linkedin.com/in/disha-navreti-039689262/?originalSubdomain=in')}>
            <View style={[styles.card,styles.elevatedCard2,styles.linkCard]}>
            <Image
              source={{
                uri:'data:image/png;base64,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'
              }}
              style={styles.cardImage}
            />
            <View style={{flexDirection:'column'}}>
              <Text style={styles.github}>Linkdin</Text>
            <Text style={styles.github}>Disha Navreti</Text>
            </View>
          </View>
          </TouchableOpacity>

       
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom:10,
  },

  headingText: {
      color: 'white',
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 0,
        paddingLeft:20,
  },

  linkContainer: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 0,
        marginLeft: 10,
        // marginRight: 0,
        gap: 0,
  },
  card: {
      flex: 1,
        // flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
        marginLeft: 10,
        marginRight: 10,
        gap: 10,
        padding: 10,
        paddingRight:40,

  },
  linkCard: {
        borderRadius: 10,
        paddingVertical: 7, 
        textAlign: 'center',  // centers text
        minWidth: 100,
  },
  elevatedCard1: {
    backgroundColor: '#4a547cff',
    elevation: 3,
    shadowOffset: { 
      width: 1, 
      height: 1,
     },
     shadowColor: '#ffffffff',
      shadowOpacity: 0.9,
  },
   elevatedCard2: {
    backgroundColor: '#4a547cff',
    elevation: 3,
    shadowOffset: { 
      width: 1, 
      height: 1,
     },
     shadowColor: '#ffffffff',
      shadowOpacity: 0.9,
  },
  cardImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  github: {
    color: 'white',
    fontSize: 18,
    
  },

})