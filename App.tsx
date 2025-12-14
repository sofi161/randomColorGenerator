import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';

const App = () => {
  const [randomColor, setRandomColor] = useState('#ffffff');

  function generateRandomColor() {
    const colorstrings = '0123456789ABCDEF';
    let color = '#';

    for (let i = 0; i < 6; i++) {
      color += colorstrings[Math.floor(Math.random() * 16)];
      console.log(color);
    }
    setRandomColor(color);
  }
  return (
    <View style={[styles.container, { backgroundColor: randomColor }]}>
      <TouchableOpacity onPress={() => generateRandomColor()}>
        <Text style={[styles.button, { backgroundColor: randomColor }]}>
          Press Me!
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 20,
    fontSize: 30,
    borderRadius: 10,
    color: 'black',
    elevation: 5,
    shadowOffset: { width: 2, height: 2 },
  },
});
