import { StyleSheet, Text, TextInput, View } from "react-native";
import Counter from "./components/Counter";
import { useState } from "react";
import Profile from "./components/Profile";

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [profileParams, setProfileParams] = useState({ name: null, age: 0 });

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handlePassValue = () => {
    setProfileParams({ name, age: count });
  };

  return (
    <View style={styles.container}>
      <Profile name={profileParams.name} age={profileParams.age} />
      <Counter
        value={count}
        handleDecrement={handleDecrement}
        handleIncrement={handleIncrement}
        passValue={handlePassValue}
      />
      <TextInput
        style={styles.textInput}
        placeholder="Input your name here"
        value={name}
        onChangeText={(text) => setName(text)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  textInput: {
    margin: 5,
    padding: 5,
    borderWidth: 3,
  },
});
