import React from "react";
import { Text, TouchableOpacity, Image, StyleSheet, ScrollView } from "react-native";
import { useNavigation } from '@react-navigation/native';

// componentes ou jsx

const PaginaInicial=()=>{
    // criar um objeto, variavel, instancia
    const navi = useNavigation();

    return(
        <ScrollView style={styles.container}>
            <Text style={styles.titulo}>🏁 Personagens de Carros 🏎️</Text>

            <TouchableOpacity
                style={styles.card}
                onPress={()=>{navi.navigate("McQueen", {
                    id: 1,
                    nome:"Relâmpago McQueen",
                    fab: "Chevrolet (Corvette C6 de corrida)",
                    preco: "US$50.000",
                    desc: "Um carro de corrida cheio de confiança e velocidade."
                })}}
            >
                <Image source={require('../img/mcqueen.png')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.mate}
                onPress={()=>{navi.navigate("Mate", {
                    id: 2, 
                    nome:"Mate", 
                    fab: "Chevrolet (Tow Truck 1951)",
                    preco: "US$15.000", 
                    desc: "Um guincho leal e divertido, melhor amigo do McQueen."
                })}}
            >
                <Image source={require('../img/mate.png')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.doc}
                onPress={()=>{navi.navigate("Doc", {
                    id: 3, 
                    nome:"Doc Hudson", 
                    fab: "Hudson Hornet (1951)",
                    preco: "US$30.000", 
                    desc: "Velha lenda das corridas, sábio e experiente."
                })}}
            >
                <Image source={require('../img/doc.png')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.luigi}
                onPress={()=>{navi.navigate("Luigi", {
                    id: 4, 
                    nome:"Luigi", 
                    fab: "Fiat (500 1959)",
                    preco: "US$12.000", 
                    desc: "Apaixonado por pneus e orgulhoso de sua loja."
                })}}
            >
                <Image source={require('../img/luigi.jpg')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.guido}
                onPress={()=>{navi.navigate("Guido", {
                    id: 5, 
                    nome:"Guido", 
                    fab: "Iveco (Empilhadeira)",
                    preco: "US$8.000", 
                    desc: "Empilhadeira rápida e eficiente, melhor amigo do Luigi."
                })}}
            >
                <Image source={require('../img/guido.jpg')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.sally}
                onPress={()=>{navi.navigate("Sally", {
                    id: 6, 
                    nome:"Sally Carrera", 
                    fab: "Porsche (911 Carrera 2002)",
                    preco: "US$70.000", 
                    desc: "Uma Porsche elegante e a paixão do McQueen."
                })}}
            >
                <Image source={require('../img/sally.png')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.ramone}
                onPress={()=>{navi.navigate("Ramone", {
                    id: 7, 
                    nome:"Ramone", 
                    fab: "Chevrolet (Impala Lowrider 1959)",
                    preco: "US$25.000", 
                    desc: "Artista de pintura automotiva, cheio de estilo."
                })}}
            >
                <Image source={require('../img/ramone.png')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.fillmore}
                onPress={()=>{navi.navigate("Fillmore", {
                    id: 8, 
                    nome:"Fillmore", 
                    fab: "Volkswagen (Kombi T2)",
                    preco: "US$10.000", 
                    desc: "Uma Kombi hippie, tranquila e cheia de boas energias."
                })}}
            >
                <Image source={require('../img/fillmore.png')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.chick}
                onPress={()=>{navi.navigate("Chick", {
                    id: 9, 
                    nome:"Chick Hicks", 
                    fab: "Buick (Regal NASCAR 1980)",
                    preco: "US$20.000", 
                    desc: "Um rival arrogante e competitivo nas pistas."
                })}}
            >
                <Image source={require('../img/chick.png')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.king}
                onPress={()=>{navi.navigate("King", {
                    id: 10, 
                    nome:"King (Strip Weathers)", 
                    fab: "Plymouth (Superbird 1970)",
                    preco: "US$60.000", 
                    desc: "Uma lenda das corridas, respeitado por todos."
                })}}
            >
                <Image source={require('../img/king.jpg')} style={styles.img}/>
                <Text style={styles.textoCard}>Informações sobre o personagem</Text>
            </TouchableOpacity>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: { 
        flex:1, 
        backgroundColor: "#222" 
    },
    titulo: {
        fontSize: 25,
        textAlign: "center",
        marginVertical: 20,
        color: "white",
        fontWeight: "bold"
    },
    card:{
        backgroundColor:"#ff0000",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    mate:{
        backgroundColor:"#8b4513",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    doc:{
        backgroundColor:"#1e345f",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    luigi:{
        backgroundColor:"#f7e37b",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    guido:{
        backgroundColor:"#5dadec",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    sally:{
        backgroundColor:"#6ca0dc",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    ramone:{
        backgroundColor:"#800080",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    fillmore:{
        backgroundColor:"#a4c639",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    chick:{
        backgroundColor:"#4caf50",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    king:{
        backgroundColor:"#4682b4",
        padding:10,
        borderRadius:15,
        alignItems:"center",
        margin:10,
        elevation:5
    },
    img:{
        width: 180,
        height: 120,
        borderRadius:10,
    },
    textoCard:{
        marginTop:10,
        color:"white",
        fontWeight:"bold"
    }
})

// FAZER TODO MEU PROJETO MEU COMPONENTE
export default PaginaInicial;