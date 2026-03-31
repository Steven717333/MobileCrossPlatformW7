import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  scrollContainer: {
    padding: 10,
  },

  card: {
    marginBottom: 25,
  },

  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 999,
  },

  textContainer: {
    flex: 1,
  },

  boldText: {
    fontWeight: "bold",
    fontSize: 16,
  },

  fab: {
    position: "absolute",
    right: 20,
    bottom: 50,
  },
  header: {
    borderBlockColor: "white"
  }
});

export default styles;