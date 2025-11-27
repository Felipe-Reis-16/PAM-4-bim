import React, { useRef } from "react";
import { View, Text, Image, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const Dev = () => {
  const anim1 = useRef(new Animated.Value(0)).current;
  const anim2 = useRef(new Animated.Value(0)).current;

  const entrar = (card) => {
    Animated.timing(card, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const sair = (card) => {
    Animated.timing(card, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Função que cria efeito 3D
  const estilo3D = (cardAnim) => ({
    transform: [
      {
        rotateX: cardAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", "8deg"],
        }),
      },
      {
        rotateY: cardAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", "-8deg"],
        }),
      },
      {
        scale: cardAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.07],
        }),
      },
    ],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💻 Desenvolvedores do Projeto 💡</Text>

      <View style={styles.linha}>

        {/* CARD 1 */}
        <Animated.View
          style={[styles.card, estilo3D(anim1)]}
          onMouseEnter={() => entrar(anim1)}
          onMouseLeave={() => sair(anim1)}
        >
          <LinearGradient colors={["#6f00ffff", "#0044ffff"]} style={styles.card}>
            <Image source={require("../img/felipe.jpeg")} style={styles.img} />
            <Text style={styles.nome}>Felipe Augusto dos Reis</Text>
          </LinearGradient>
        </Animated.View>

        {/* CARD 2 */}
        <Animated.View
          style={[styles.card, estilo3D(anim2)]}
          onMouseEnter={() => entrar(anim2)}
          onMouseLeave={() => sair(anim2)}
        >
          <LinearGradient colors={["#0095afff", "#03940aff"]} style={styles.card}>
            <Image source={require("../img/douglas.jpeg")} style={styles.img} />
            <Text style={styles.nome}>Douglas Moreira de Campos Junior</Text>
          </LinearGradient>
        </Animated.View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#111",
    alignItems: "center",
    paddingVertical: 40,
  },
  titulo: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
    paddingHorizontal: 20,
  },
  card: {
    width: "100%",
    maxWidth: 350,
    height: 500,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    elevation: 10,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#fff3",
  },
  img: {
  width: 200,
  height: 200,
  borderRadius: 999,
  borderWidth: 2,
  borderColor: "#fff",
  },
  nome: {
    marginTop: 10,
    color: "#fff",
    fontWeight: "bold",
    fontSize: 22,
    justifyContent: "center",
    textAlign: "center",
  },
});

export default Dev;
