import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableWithoutFeedback,
  Animated,
  StyleSheet,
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
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1B475D" />
        <Text style={styles.loadingText}>Cargando fotos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Galería PICSUM</Text>

      <FlatList
        data={photos}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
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
      friction: 7,
      tension: 12,
      useNativeDriver: true,
    }).start();
    setFlipped(!flipped);
  };

  return (
    <TouchableWithoutFeedback onPress={flipCard}>
      <View style={styles.cardWrapper}>
        <Animated.View
          style={[
            styles.card,
            {
              transform: [{ rotateY: frontInterpolate }],
              position: "absolute",
              backgroundColor: "#EEE5C2",
            },
          ]}
        >
          <Image
            source={{ uri: photo.download_url }}
            style={styles.image}
            resizeMode="cover"
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            {
              transform: [{ rotateY: backInterpolate }],
              backgroundColor: "#1B475D",
              justifyContent: "center",
              alignItems: "center",
            },
          ]}
        >
          <Text style={styles.author}>{photo.author}</Text>
          <Text style={styles.info}>ID: {photo.id}</Text>
          <Text style={styles.info}>
            Tamaño: {photo.width}x{photo.height}
          </Text>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Picsum</Text>
          </View>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEE5C2",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1B475D",
    marginTop: 50,
    marginBottom: 20,
    letterSpacing: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EEE5C2",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#1B475D",
  },
  cardWrapper: {
    alignItems: "center",
    marginVertical: 14,
  },
  card: {
    width: 350,
    height: 200,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
    backfaceVisibility: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
  },
  author: {
    color: "#FAD564",
    fontWeight: "bold",
    fontSize: 20,
  },
  info: {
    color: "#D3DC7C",
    fontSize: 14,
    marginTop: 4,
  },
  tag: {
    marginTop: 10,
    backgroundColor: "#8EBD9D",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tagText: {
    color: "#1B475D",
    fontWeight: "bold",
  },
});
