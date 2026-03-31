import React, { useState } from 'react';
import {
  Button, FlatList,
  Text, TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [expenses, setExpenses] = useState<any[]>([]);

  const addExpense = () => {
    if (title.trim() === '' || amount.trim() === '') {
      alert("Please enter valid title and amount");
      return;
    }

    const parsedAmount = parseFloat(amount);

    if (isNaN(parsedAmount)) {
      alert("Amount must be a number");
      return;
    }

    const newExpense = {
      id: Date.now().toString(),
      title,
      amount: parsedAmount,
      date: new Date().toLocaleDateString() // ⭐ added
    };

    setExpenses([...expenses, newExpense]);
    setTitle('');
    setAmount('');
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <View style={{
      flex: 1,
      padding: 20,
      marginTop: 40,
      backgroundColor: 'white'
    }}>

      <Text style={{
        fontSize: 26,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center'
      }}>
        Expense Tracker
      </Text>

      <TextInput
        placeholder="Enter title"
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          marginTop: 20,
          padding: 10,
          borderRadius: 5,
          backgroundColor: 'white',
          color: 'black'
        }}
      />

      <TextInput
        placeholder="Enter amount"
        placeholderTextColor="#888"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          marginTop: 10,
          padding: 10,
          borderRadius: 5,
          backgroundColor: 'white',
          color: 'black'
        }}
      />

      {/* Buttons Section */}
      <View style={{ marginTop: 10 }}>
        <Button title="Add Expense" onPress={addExpense} />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button title="Clear All" onPress={() => setExpenses([])} />
      </View>

      <Text style={{
        marginTop: 20,
        fontSize: 18,
        color: 'black',
        fontWeight: 'bold'
      }}>
        Total: ₹ {total}
      </Text>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => deleteExpense(item.id)}>
            <Text style={{
              padding: 12,
              marginTop: 10,
              backgroundColor: '#e6e6e6',
              borderRadius: 5,
              color: 'black'
            }}>
              {item.title} - ₹ {item.amount} ({item.date})
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{
            marginTop: 20,
            textAlign: 'center',
            color: 'gray'
          }}>
            No expenses added yet
          </Text>
        }
      />

    </View>
  );
}