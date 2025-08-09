import { useState } from "react";
import { Button, FlatList, Modal, StyleSheet, Text, TextInput, View } from "react-native";
import uuid from 'react-native-uuid'



const app = () => {
  const [newTitleProduct, setNewTitleProduct] = useState("")
  const [newPriceProduct, setNewPriceProduct] = useState("")
  const [products, setProducts] = useState([])
  const [productSelected, setProductSelected] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const handlerAddProduct = () => {
    const newProduct={
      id: uuid.v4(),
      title: newTitleProduct, 
      price: newPriceProduct
    }
    
    setProducts(current =>[...current, newProduct])
    setNewTitleProduct("")
    setNewPriceProduct("")
  }
  const handelerModal = (item) => {
    setProductSelected(item)
    setModalVisible(true)
  
  }
  const handlerDeleteProduct = () => {
    setProducts(current => current.filter(product => product.id !== productSelected.id))
    setModalVisible(false)
  }
  
return   <View style={styles.container}>
              <View style={styles.inputContainer}>
                <TextInput 
                style={styles.input}
                placeholder="producto"
                value={newTitleProduct}
                onChangeText={(t) => setNewTitleProduct(t)}
                />
                <TextInput 
                style={styles.input}
                placeholder="precio"
                value={newPriceProduct}
                onChangeText={(t)=> setNewPriceProduct(t)}
                />
                <Button 
                style={styles.button}
                title="ADD" 
                onPress={handlerAddProduct}
                />
              </View>
              <View style={styles.listContainer}>
                <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({item}) => (  
                                            <View style={styles.cardProduct}>
                                              <Text style={styles.cardTittle}>{item.title}</Text>
                                              <Text>$ {item.price}</Text>
                                              <Button title="DEL" onPress={()=> handelerModal(item)}/>
                                            </View>
                                        )
                            }
                />
                              
              </View>
              <Modal visible={modalVisible}>
                <View style={styles.modalContainer}>
                  <View style={styles.modalContent}>
                    <Text style={styles.modalText}>Esta seguro que quiere borrar?</Text>
                    <Text style={styles.modalText}>{productSelected.title}</Text>
                    <Button title="Aceptar" onPress={handlerDeleteProduct}/>
                    <Button title="Cancelar" onPress={() => setModalVisible(false)}/>
                  </View>
                </View>
              </Modal>
 
        </View>
}


const styles = StyleSheet.create({
  container: {
    flex:1, 
    justifyContent:"start", 
    lignItems:"center",
    marginTop:30,
 },
  inputContainer:{
    flexDirection:"row",
    alignItems:"center",
    width:"100%",
    justifyContent:"space-around",
    padding:5,
 },
  input:{
    borderWidth:4,
    paddingHorizontal:10,
    paddingVertical:5,
    width:"40%",
    

 },
  button:{
    width:"20%",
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


 },
 modalContent:{
    width:"80%",
    borderWidth:2,
    padding:10,
    gap:10,
 },
modalText:{
  textAlign:"center",

},
modalContainer:{
  flex:1,
  justifyContent:"center",
  alignItems:"center",

}


})
export default app;