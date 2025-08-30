import { StyleSheet,Image, Text, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'

 function ImageContainer() {
  return (
    <View style={styles.container}>
        <View >
             <LinearGradient 
                  colors={['#475373ff', '#26375fff', '#1f2e57ff']} 
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.ImageContainer}
                  >
                   
                   <View style={styles.avatarContainer}>
                    <Image
                        source={require('../assets/disha.jpg')} // put your photo in assets folder
                        style={styles.avatar}
                    />
                    </View>


                   <View>
                    <Text style={styles.HeadingText}>Disha Navreti</Text>
                   </View>

                   <View style={styles.AboutMeContainer}>

                     <View style={styles.AboutBranch}>
                        <Image
                        source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXE7kqQD8m6tryBodn8Kk7uqrwj1sHC1iqAA&s'}}
                         style={styles.TinyLogo}
                        />
                        <Text style={styles.Branch}>Computer Science and Engineering</Text>
                     </View>

                    <View style={styles.AboutYear}>
                        <Image
                        source={{uri:'data:image/png;base64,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'}}
                         style={styles.TinyLogo}
                        />
                        <Text style={styles.Year}>Fourth Year</Text>
                     </View>
                     
                     <View style={styles.AboutCollege}>
                        <Image
                        source={{uri:'data:image/png;base64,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'}}
                         style={styles.TinyLogo}
                        />
                        <Text style={styles.College}>SISTec-E</Text>
                     </View>
                       
                     
                     <View style={styles.AboutContact}>
                        <View style={styles.AboutLocation}>
                            <Image
                            source={{uri:'data:image/png;base64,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'}}
                            style={styles.TinyLogo}
                            />
                            <Text style={styles.location}>Bhopal</Text>
                        </View>
                        <View style={styles.AboutPhone}>
                            <Image
                            source={{uri:'data:image/png;base64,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'}}
                            style={styles.TinyLogo}
                            />
                            <Text style={styles.phone}>+91-62635*****</Text>
                        </View>
                     </View>
                       
                   </View>

                  </LinearGradient>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
     container: {
        flex: 1,
        marginTop: 70,
        alignItems: 'center',
        
     },

avatarContainer: {
  marginTop: -60, // pull image above card
  alignSelf: 'center',
  shadowColor: '#000',
  shadowOpacity: 0.9,
  shadowOffset: { width: 0, height: 10 },
  shadowRadius: 20,
  elevation: 15,
  borderRadius: 70,
  overflow: 'hidden',
  backgroundColor: '#96a2b4ff', // gives border-like effect
  padding: 4, // thin white border
},
avatar: {
  width: 130,
  height: 130,
  borderRadius: 70,
},



   ImageContainer: {
        flex: 1,
        height: 370,
        width: 350,
        backgroundColor: '#444763ef',
        // justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        
    },
    HeadingText: {
        color: 'white',
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 20,
    },
    
    AboutMeContainer: {
        marginTop: 30,
        
    },
    AboutBranch: {
        // flex:1,
        flexDirection: 'row',
        gap: 7,
       
    },
    AboutYear: {
        // flex:1,
        flexDirection: 'row',
        gap: 7,
        marginTop: 7,
    },
    AboutCollege: {
        // flex:1,
        flexDirection: 'row',
        gap: 7,
        marginTop: 7,
    },
    AboutContact: {
        // flex:1,
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: 50,
    },
    AboutLocation:{
        flexDirection: 'row',
        gap: 7,
    },
    AboutPhone:{
        flexDirection: 'row',
        gap: 7,

    },
    TinyLogo: {
        width: 28,
        height: 28,
        borderRadius: 50,
        overflow: 'hidden',

    },

    Branch: {
         color: 'white',
         fontSize:18,
        
    },
    Year: {
         color: 'white',
          fontSize:16,
    },
    College: {
         color: 'white',
          fontSize:16,
    },
    location: {
         color: 'white',
          fontSize:16,
    },
    phone: {
         color: 'white',
          fontSize:16,
    },
    
})
export default ImageContainer;