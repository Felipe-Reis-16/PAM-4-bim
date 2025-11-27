import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

// componentes ou jsx

const Chick=({route})=>{

    const {id, nome, fab, preco, desc} = route.params;
    const navi = useNavigation();
    return(
        <View style={styles.container}>
            <Image source={require('../img/chick.png')} style={styles.img}/>

            <View style={styles.cardInfo}>
                <Text style={styles.titulo}>{nome}</Text>
                <Text style={styles.info}>Id: {id}</Text>
                <Text style={styles.info}>Fabricante: {fab}</Text>
                <Text style={styles.info}>Preço: {preco}</Text>
                <Text style={styles.info}>Descrição: {desc}</Text> 
            </View>

            <TouchableOpacity style={styles.btn} onPress={()=>{navi.push("King", {
                id: 10, 
                nome:"King (Strip Weathers)", 
                fab: "Plymouth (Superbird 1970)",
                preco: "US$60.000", 
                desc: "Uma lenda das corridas, respeitado por todos."
            })}}>
                <Text style={styles.textBtn}>Próximo personagem ➜</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnVoltar} onPress={() => navi.goBack()}>
                <Text style={styles.textBtn}>⟵ Voltar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{ flex:1, alignItems:"center", backgroundColor:"#111" },
    img:{ width:200, height:130, marginTop:30 },
    cardInfo:{
        backgroundColor:"#4caf50",
        padding:15,
        borderRadius:10,
        width:"85%",
        marginTop:20,
    },
    titulo:{ fontSize:22, 
        fontWeight:"bold", 
        color:"black", 
        textAlign:"center", 
        marginBottom:10 
    },
     info: {
        fontSize:16, 
        fontWeight:"bold", 
        color:"black", 
        textAlign:"left", 
        marginBottom:10
    },
    btn:{
        backgroundColor:"#ffaa00",
        padding:12,
        borderRadius:10,
        marginTop:20,
        width:"70%",
        alignItems:"center"
    },
    btnVoltar:{
        backgroundColor:"#555",
        padding:12,
        borderRadius:10,
        marginTop:10,
        width:"70%",
        alignItems:"center"
    },
    textBtn:{ color:"white", fontWeight:"bold" }
})

// FAZER TODO MEU PROJETO MEU COMPONENTE
export default Chick;