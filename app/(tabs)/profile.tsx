import { Link, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";
import { Avatar } from "react-native-paper";

export default function home() {
    const { userName, email, profile } = useLocalSearchParams<{
    userName: string;
    email: string;
    profile: string;
  }>();
    return(
        <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <Avatar.Image size={100} source={{ uri: profile }}/>
            <Text>{userName}&apos;s Profile</Text>
            <Text>{email}</Text>
            <Link href="./home" push asChild>
                <Button title="Go To Home Screen"/>
            </Link>
        </View>
    )
}