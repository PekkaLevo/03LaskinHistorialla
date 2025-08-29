import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, Alert, FlatList} from 'react-native';


export default function App() {
  const[num1, setNum1] = useState("");
  const[num2, setNum2] = useState("");
  const[result, setResult] = useState(null);
  const[history, setHistory] = useState([]);

  const toNum = (s) => (s.trim() === '' ? NaN : parseFloat(s));

  const pushHistory = (a, op, b, res) => {
    const item = {
      id: Date.now().toString(),
      expr: `${a} ${op} ${b} = ${res}`,
    };
    setHistory((prev) => [item, ...prev]);
  }

  const Summa = () => {
    const a = toNum(num1);
    const b = toNum(num2);
    if (isNaN(a) || isNaN(b)) {
      Alert.alert('Virhe', 'Anna kaksi numeroa.');
      setResult(null);
      return;
    }
    const sum = a + b;
    setResult(sum);
    pushHistory(a, "+", b, sum);
    Alert.alert('Summa', `Tuloksesi: ${sum}`);
  };
  const Erotus = () => {
    const a = toNum(num1);
    const b = toNum(num2);
    if (isNaN(a) || isNaN(b)) {
      Alert.alert('Virhe', 'Anna kaksi numeroa.');
      setResult(null);
      return;
    }
    const ero = a - b;
    setResult(ero);
    pushHistory(a, "-", b, ero);
    Alert.alert('Erotus', `Tuloksesi: ${ero}`);
  };

  return (
    <View style={styles.container}>
      <Text style={{fontSize: 20, fontWeight: "bold"}}>
       Result: {result !== null ? result: ""}
      </Text>

      <TextInput
      style={{height: 40, borderWidth: 1, borderColor: 'black', borderRadius: 5,
           marginBottom: 10, paddingHorizontal: 10, width: '35%', }}
        placeholder="1.number"
        keyboardType="numeric"
        onChangeText={setNum1} 
        value={num1}
      />

      <TextInput
        style={{height: 40, borderWidth: 1, borderColor: 'black', borderRadius: 5,
          marginBottom: 10, paddingHorizontal: 10, width: '35%', }}
        placeholder="2.number"
        keyboardType="numeric"
        onChangeText={setNum2} 
        value={num2} 
      />

      <View style={{flex: 0, flexDirection: 'row',
        alignItems: 'center', justifyContent: 'space-around'}}>
          <View style={{marginHorizontal: 10}}>
            <Button title=" + " onPress={Summa}/>
          </View>  
          <View style={{marginHorizontal: 10}}>
            <Button title=" - " onPress={Erotus}/>
          </View>
      </View>

      <Text style={styles.historyName}>History</Text>
      <FlatList
        style={styles.history}
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => <Text style={styles.historyItem}>{item.expr}</Text>}
        ListEmptyComponent={<Text style={styles.historyEmpty}>No history so far.</Text>}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{alignItems: "center"}}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
    width:"60%",
  },
  buttonsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  historyName: {
    marginTop: 40,
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    textAlign: 'center',
  },
  history: {
    width:"80%",
    maxHeight: 220,
  },
  historyItem: {
    paddingVertical: 6,
  },
  historyEmpty: {
    textAlign: "center",
    color: "#777",
    paddingVertical: 8,
  },
});

