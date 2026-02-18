import { Button, Text, View } from "react-native";
import { iProfile } from "./Profile";

interface iCounter {
  handleIncrement: () => void;
  handleDecrement: () => void;
  passValue: (params: iProfile) => void;
  value: number;
}

const Counter = ({
  handleIncrement,
  handleDecrement,
  passValue,
  value,
}: iCounter) => {
  return (
    <View>
      <Text>{value}</Text>
      <Button title="Increment" onPress={handleIncrement} />
      <Button title="Decrement" onPress={handleDecrement} />
      <Button
        title="Pass Value"
        onPress={() => passValue({ name: "John Doe", age: 30 })}
      />
    </View>
  );
};

export default Counter;
