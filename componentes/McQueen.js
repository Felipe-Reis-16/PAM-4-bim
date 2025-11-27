import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

// componentes ou jsx

const McQueen=({route})=>{

    const {id, nome, fab, preco, desc} = route.params;
    const navi = useNavigation();

    return(
        <View style={styles.container}>
            <Image source={require('../img/mcqueen.png')} style={styles.img}/>

            <View style={styles.cardInfo}>
                <Text style={styles.titulo}>{nome}</Text>
                <Text style={styles.info}>Id: {id}</Text>
                <Text style={styles.info}>Fabricante: {fab}</Text>
                <Text style={styles.info}>Preço: {preco}</Text>
                <Text style={styles.info}>Descrição: {desc}</Text>
            </View>

            <TouchableOpacity style={styles.btn} onPress={()=>{navi.push("Mate", {
                id: 2, 
                nome:"Mate", 
                fab: "Chevrolet (Tow Truck 1951)",
                preco: "US$15.000", 
                desc: "Um guincho leal e divertido, melhor amigo do McQueen."
            })}}>
                <Text style={styles.textBtn}>Próximo personagem ➜</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnVoltar} onPress={() => navi.goBack()}>
                <Text style={styles.textBtn}>⟵ Voltar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{ 
        flex:1, 
        alignItems:"center", 
        backgroundColor:"#111" 
    },
    info: {
        fontSize:16, 
        fontWeight:"bold", 
        color:"white", 
        textAlign:"left", 
        marginBottom:10
    },
    img:{ 
        width:200, 
        height:130, 
        marginTop:30 
    },
    cardInfo:{
        backgroundColor:"#ff0000",
        padding:15,
        borderRadius:10,
        width:"85%",
        marginTop:20,
    },
    titulo:{ 
        fontSize:25, 
        fontWeight:"bold", 
        color:"white", 
        textAlign:"center", 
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
    textBtn:{ 
        color:"white", 
        fontWeight:"bold" 
    }
})

// FAZER TODO MEU PROJETO MEU COMPONENTE
export default McQueen;