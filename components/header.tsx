import React from "react";
import { Text, View, StyleSheet } from "react-native";

const Header = () => (
 <View style={{ flexDirection: "row" }}>
   <Text style={[styles.header, { color: "#E64C3C" }]}>C</Text>
   <Text style={[styles.header, { color: "#E57E31" }]}>O</Text>
   <Text style={[styles.header, { color: "#F1C431" }]}>L</Text>
   <Text style={[styles.header, { color: "#68CC73" }]}>O</Text>
   <Text style={[styles.header, { color: "#3998DB" }]}>R</Text>
   <Text style={styles.header}>clamp</Text>
 </View>
);

const styles = StyleSheet.create({
 header: {
   fontSize: 50,
   color: "#ecf0f1",
   fontFamily: "dogbyte"
 }
});

export { Header };
