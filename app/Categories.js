import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';

const Categories = () => {
  const router = useRouter();
  return (
    <ScrollView>
        <Screen>
            <AppText
      style={{
        textAlign : "center",
        fontSize : 25,
        
        
      }}>DisCoverNz</AppText>

      <Image
                      source ={require("../assets/images/R.jpeg")}
                      style = {{
                          width: "100%",
                          height: 150,
              
                      }}
                      />

                      <Text style={{ flex: 1, marginLeft: 0, fontSize: 14, color: "black" }}>
    Thrill-seekers’ paradise with bungee jumping,
     skydiving, rafting, and glacier hikes set in
      stunning landscapes. Adventure activities suit
       all levels, from beginners to adrenaline pros. Nature 
       and adventure combine to give experiences you’ll never
        forget
  </Text>

        <TouchableOpacity
              style={{
                backgroundColor: "green",
                padding: 10,
                alignItems: "center",
                width: "100%",
                marginTop: 10,
              }}
              onPress={() => router.push('/Adventure')

      }
             >
                <Text
                style={{
                    fontSize: 25,
                    color: "white",
                }}>Explore Adventure</Text>
              </TouchableOpacity>

              <Image
                      source ={require("../assets/images/beach.jpg")}
                      style = {{
                          width: "100%",
                          height: 150,
              
                      }}
                      />

                       <Text style={{ flex: 1, marginLeft: 0, fontSize: 14, color: "black" }}>
   Camping in New Zealand is the perfect way
    to connect with nature and enjoy the outdoors.
     Whether it’s by a tranquil lake, a lush 
     forest, or a sandy beach, camping lets you 
     relax, explore, and unwind. Spend your nights
      under the stars and your days discovering scenic landscapes
   , making every moment a true outdoor adventure.
  </Text>

        <TouchableOpacity
              style={{
                backgroundColor: "green",
                padding: 10,
                alignItems: "center",
                width: "100%",
                marginTop: 10,
              }}
              onPress={() => router.push('/Camping')

      }
             >
              
                <Text
                style={{
                    fontSize: 25,
                    color: "white",
                }}>camping in beach</Text>
              </TouchableOpacity>

              <Image
                      source ={require("../assets/images/nightlife.jpeg")}
                      style = {{
                          width: "100%",
                          height: 150,
              
                      }}
                      />

                       <Text style={{ flex: 1, marginLeft: 0, fontSize: 14, color: "black" }}>
    Vibrant bars, clubs, and live music
     in cities like Auckland, Wellington, and 
     Queenstown, with a friendly Kiwi vibe. 
     Cafes and lounges offer relaxed evenings,
      while clubs keep the energy going late.
       The nightlife scene mixes
     local culture with international trends.
  </Text>

        <TouchableOpacity
              style={{
                backgroundColor: "green",
                padding: 10,
                alignItems: "center",
                width: "100%",
                marginTop: 10,
              }}
              onPress={() => router.push('/Nightlife')

      }
             >
                <Text
                style={{
                    fontSize: 25,
                    color: "white",
                }}>Explore Nightlife</Text>
              </TouchableOpacity>
        
        </Screen>
    </ScrollView>
  )
}

export default Categories

const styles = StyleSheet.create({})