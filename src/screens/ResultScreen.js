import React from 'react';
import { View, Text, Button, ScrollView } from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { result } = route.params;
  return (
    <ScrollView contentContainerStyle={{flexGrow:1, justifyContent:'center', alignItems:'center', padding:20}}>
      <Text style={{fontSize:24, fontWeight:'bold'}}>Results</Text>
      <Text style={{marginTop:12}}>Score: {result.score} / {result.total}</Text>
      <View style={{marginTop:20, width:'100%'}}>
        {result.results && result.results.map((r, i)=>(
          <View key={i} style={{padding:12, borderBottomWidth:1, borderColor:'#eee'}}>
            <Text>Question ID: {r.questionId}</Text>
            <Text>Selected: {r.selected}</Text>
            <Text>Correct: {r.isCorrect ? 'Yes' : 'No'}</Text>
          </View>
        ))}
      </View>
      <Button title="Back" onPress={()=>navigation.popToTop()} />
    </ScrollView>
  );
}
