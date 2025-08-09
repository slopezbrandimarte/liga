import { Button, StyleSheet, Text, TextInput, View } from "react-native";



const app = () => {
 
return   <View style={styles.container}>
              <View style={styles.inputContainer}>
                <TextInput style={styles.input}/>
                <Button title="ADD" />
              </View>
              <View style={styles.listContainer}>
                <View style={styles.cardProduct}>
                  <Text>Coca cola</Text>
                  <Text>Price: 1.50$</Text>
                  <Button title="DEL"/>
                </View>
                <View style={styles.cardProduct}>
                  <Text>Coca cola</Text>
                  <Text>Price: 1.50$</Text>
                  <Button title="DEL"/>
                </View>
                <View style={styles.cardProduct}>
                  <Text>Coca cola</Text>
                  <Text>Price: 1.50$</Text>
                  <Button title="DEL"/>
                </View>

              </View>
 
        </View>
}


const styles = StyleSheet.create({
 container: {
  
    flex:1, 
    justifyContent:"start", 
    alignItems:"center",
    marginTop:"30%",
 },
  inputContainer:{
  flexDirection:"row",
  alignSelf:"stretch",
  justifyContent:"space-around",
 },
 input:{
  borderWidth:4,
  paddingHorizontal:10,
  paddingVertical:5,
  width:"80%",
  

 },
 listContainer:{
  width:"100%",
 },
 cardProduct:{
  flexDirection:"row",
  padding:10,
  margin:10,
  justifyContent:"space-around",
  alignItems:"center",
  borderWidth:4,

 }



})
export default app;