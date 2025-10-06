import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';

export default function QuestionCard({ question, selectedIndex, onSelect }) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.question}>{question.questionText}</Text>
        {question.options.map((opt, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.option, selectedIndex === i ? styles.selected : null]}
            onPress={() => onSelect(i)}
          >
            <Text>{opt}</Text>
          </TouchableOpacity>
        ))}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { margin: 12, padding: 8, borderRadius: 12, elevation: 2 },
  question: { fontSize: 18, marginBottom: 12 },
  option: { padding: 12, borderRadius: 8, borderWidth:1, borderColor:'#eee', marginVertical:6, backgroundColor:'#fff' },
  selected: { backgroundColor:'#e6f0ff', borderColor:'#4b7bec' }
});
