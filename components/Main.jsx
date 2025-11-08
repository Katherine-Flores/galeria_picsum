import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableWithoutFeedback,
  Animated,
} from "react-native";
import { getPhotos } from "../lib/api";

export function Main() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPhotos() {
      const data = await getPhotos();
      setPhotos(data);
      setLoading(false);
    }
    loadPhotos();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#000" />
        <Text>Cargando fotos...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          textAlign: "center",
          marginTop: 40,
          marginBottom: 10,
        }}
      >
        Galería de Fotos
      </Text>

      <FlatList
        data={photos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <FlipCard photo={item} />}
      />
    </View>
  );
}

function FlipCard({ photo }) {
  const [flipped, setFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });
  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"],
  });

  const flipCard = () => {
    Animated.spring(flipAnim, {
      toValue: flipped ? 0 : 180,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
    setFlipped(!flipped);
  };

  return (
    <TouchableWithoutFeedback onPress={flipCard}>
      <View style={{ alignItems: "center", marginVertical: 12 }}>
        <Animated.View
          style={{
            backfaceVisibility: "hidden",
            transform: [{ rotateY: frontInterpolate }],
            position: "absolute",
          }}
        >
          <Image
            source={{ uri: photo.download_url }}
            style={{
              width: 350,
              height: 200,
              borderRadius: 10,
            }}
            resizeMode="cover"
          />
        </Animated.View>

        <Animated.View
          style={{
            width: 350,
            height: 200,
            backgroundColor: "#222",
            borderRadius: 10,
            justifyContent: "center",
            alignItems: "center",
            transform: [{ rotateY: backInterpolate }],
            backfaceVisibility: "hidden",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 18 }}>
            {photo.author}
          </Text>
          <Text style={{ color: "#ccc" }}>ID: {photo.id}</Text>
          <Text style={{ color: "#ccc" }}>
            Tamaño: {photo.width}x{photo.height}
          </Text>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}
