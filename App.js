import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from "react-native";

const API_URL = "http://192.168.0.142:5000/movies";

export default function App() {
  const [movies, setMovies] = useState([]);

  const [id, setId] = useState(null);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");

  const [search, setSearch] = useState("");

  const getMovies = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setMovies(data);
    } catch (error) {
      alert("Nuk mund te lidhet me serverin");
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  const saveMovie = async () => {
    if (title === "" || genre === "" || year === "") {
      alert("Ploteso te gjitha fushat");
      return;
    }

    const method = id === null ? "POST" : "PUT";
    const url = id === null ? API_URL : `${API_URL}/${id}`;

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          genre,
          year,
        }),
      });

      const result = await response.json();

      alert(result.message);

      setId(null);
      setTitle("");
      setGenre("");
      setYear("");

      getMovies();
    } catch (error) {
      alert("Diqka shkoi keq");
    }
  };

  const editMovie = (movie) => {
    setId(movie.id);
    setTitle(movie.title);
    setGenre(movie.genre);
    setYear(String(movie.year));
  };

  const deleteMovie = async (movieId) => {
    try {
      const response = await fetch(`${API_URL}/${movieId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      alert(result.message);
      getMovies();
    } catch (error) {
      alert("Gabim, filmi nuk u fshi");
    }
  };

  const toggleWatched = async (movieId) => {
    try {
      const response = await fetch(`${API_URL}/${movieId}/watched`, {
        method: "PUT",
      });

      const result = await response.json();

      alert(result.message);
      getMovies();
    } catch (error) {
      alert("Gabim, statusi nuk u ndryshua");
    }
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
      movie.genre.toLowerCase().includes(search.toLowerCase()) ||
      String(movie.year).includes(search)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Movie Watchlist</Text>

      <TextInput
        style={styles.input}
        placeholder="Titulli i filmit"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Zhanri"
        value={genre}
        onChangeText={setGenre}
      />

      <TextInput
        style={styles.input}
        placeholder="Viti"
        value={year}
        onChangeText={setYear}
        keyboardType="numeric"
      />

      <Button
        title={id === null ? "Shto film" : "Update film"}
        onPress={saveMovie}
      />

      <TextInput
        style={styles.input}
        placeholder="Kerko film..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredMovies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.movieTitle}>{item.title}</Text>

            <Text>Zhanri: {item.genre}</Text>
            <Text>Viti: {item.year}</Text>

            <Text>
              Statusi: {item.watched === 1 ? "Shikuar" : "I pashikuar"}
            </Text>

            <View style={styles.buttons}>
              <Button
                title="Edito"
                onPress={() => editMovie(item)}
              />

              <Button
                title="Fshi"
                onPress={() => deleteMovie(item.id)}
              />
            </View>

            <Button
              title={
                item.watched === 1
                  ? "I pashikuar"
                  : "I shikuar"
              }
              onPress={() => toggleWatched(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 25,
    letterSpacing: 1,
  },

  input: {
    backgroundColor: "#1e293b",
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 14,
  },

  card: {
    backgroundColor: "#1e293b",
    borderRadius: 22,
    padding: 18,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#334155",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,

    elevation: 8,
  },

  movieTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#f8fafc",
    marginBottom: 10,
  },

  movieInfo: {
    color: "#cbd5e1",
    fontSize: 15,
    marginBottom: 5,
    lineHeight: 22,
  },

  watchedText: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "700",
    color: "#22c55e",
  },

  notWatchedText: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "700",
    color: "#ef4444",
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    marginBottom: 10,
  },

  editButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    flex: 1,
    marginRight: 5,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    flex: 1,
    marginLeft: 5,
    alignItems: "center",
  },

  watchButton: {
    backgroundColor: "#22c55e",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 15,
  },

  searchInput: {
    backgroundColor: "#111827",
    color: "#fff",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#374151",
    marginTop: 20,
    marginBottom: 20,
  },

  emptyText: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 16,
    marginTop: 40,
  },

  badgeWatched: {
    backgroundColor: "#16a34a",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 30,
    marginTop: 10,
  },

  badgeNotWatched: {
    backgroundColor: "#dc2626",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 30,
    marginTop: 10,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical: 12,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  yearText: {
    color: "#60a5fa",
    fontWeight: "bold",
    fontSize: 16,
  },

  genreText: {
    color: "#fbbf24",
    fontWeight: "600",
    fontSize: 15,
    marginTop: 4,
  },

  formContainer: {
    backgroundColor: "#1e293b",
    borderRadius: 24,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#334155",
  },

  addButtonContainer: {
    marginTop: 10,
    borderRadius: 14,
    overflow: "hidden",
  },

  listContent: {
    paddingBottom: 100,
  },
});