import { Link, Stack } from "expo-router";
import { useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import Animated, { FadeInLeft } from "react-native-reanimated";
import styles from "../AppStyles";
import userData from "../data.json";

import {
  Appbar,
  Avatar,
  Card,
  Divider,
  FAB,
  Searchbar,
  Text,
  useTheme
} from "react-native-paper";

export default function UserList() {
  const theme = useTheme();
  const [searchVisible, setSearchVisible] = useState(false);
  const [query, setQuery] = useState("");


  const filteredUsers = userData.filter((user) =>
    user.name.toLowerCase().includes(query.toLowerCase()) ||
    user.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      
      <Appbar.Header style={{ backgroundColor: theme.colors.secondary }}>
        <Appbar.Content
          title="User List"
          titleStyle={{ color: "white" }}
          style={{ flex: searchVisible ? 0 : 1 }}
        />

        {searchVisible && (
          <Searchbar
            placeholder="Search user..."
            value={query}
            onChangeText={setQuery}
            style={{
              flex: 1,
              height: 40,
              marginRight: 5
            }}
            inputStyle={{ fontSize: 14 }}
          />
        )}

        <Appbar.Action
          icon={searchVisible ? "close" : "magnify"}
          iconColor="white"
          onPress={() => {
            setSearchVisible(!searchVisible);
            if (searchVisible) setQuery("");
          }}
        />
      </Appbar.Header>

      <Divider />

     
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.colors.secondary }]}
        contentContainerStyle={styles.scrollContainer}
      >
        {filteredUsers.length === 0 ? (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No users found
          </Text>
        ) : (
          filteredUsers.map((user, index) => (
            <Animated.View key={index} entering={FadeInLeft.delay(index * 250).duration(500)}>
            <Card
              key={index}
              mode="elevated"
              style={[
                styles.card,
                { backgroundColor: theme.colors.background }
              ]}
            >
              <Link
                href={{
                  pathname: "/profile",
                  params: { userName: user.name, email: user.email, profile: user.photo_url }
                }}
                push
                asChild
              >
                <TouchableOpacity>
                  <Card.Content style={styles.cardContent}>
                    <Avatar.Image
                      size={50}
                      source={{ uri: user.photo_url }}
                    />

                    <View style={styles.textContainer}>
                      <Text style={styles.boldText}>{user.name}</Text>
                      <Text variant="bodyMedium">{user.email}</Text>
                    </View>
                  </Card.Content>
                 
                </TouchableOpacity>
              </Link>
            </Card>
            </Animated.View>
          ))
        )}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => console.log("Tambah User")}
      />
    </>
  );
}