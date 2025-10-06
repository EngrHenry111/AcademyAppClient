import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { createQuestion } from '../utils/api';

export default function CreateQuestionScreen({ navigation }) {
  const [subject, setSubject] = useState('Mathematics');
  const [examType, setExamType] = useState('JAMB');
  const [year, setYear] = useState('2023');
  const [questionText, setQuestionText] = useState('');
  const [optionsText, setOptionsText] = useState('A. Option1\nB. Option2\nC. Option3\nD. Option4');
  const [correct, setCorrect] = useState('A');
  const [explanation, setExplanation] = useState('');

  const handleCreate = async ()=>{
    const options = optionsText.split('\n').map(s=>s.trim()).filter(Boolean);
    try{
      await createQuestion({ subject, examType, year: parseInt(year,10), questionText, options, correctAnswer: correct, explanation });
      Alert.alert('Success', 'Question created');
      navigation.goBack();
    }catch(err){
      Alert.alert('Error', 'Failed to create');
    }
  };

  return (
    <View style={{flex:1, padding:12, backgroundColor:'#f6f8ff'}}>
      <TextInput label="Subject" value={subject} onChangeText={setSubject} style={{marginBottom:8, backgroundColor:'#fff'}} />
      <TextInput label="Exam Type" value={examType} onChangeText={setExamType} style={{marginBottom:8, backgroundColor:'#fff'}} />
      <TextInput label="Year" value={year} onChangeText={setYear} style={{marginBottom:8, backgroundColor:'#fff'}} />
      <TextInput label="Question" value={questionText} onChangeText={setQuestionText} multiline style={{marginBottom:8, backgroundColor:'#fff'}} />
      <TextInput label="Options (one per line, prefix with A., B., ...)" value={optionsText} onChangeText={setOptionsText} multiline style={{marginBottom:8, backgroundColor:'#fff'}} />
      <TextInput label="Correct Answer Letter (A/B/C...)" value={correct} onChangeText={setCorrect} style={{marginBottom:8, backgroundColor:'#fff'}} />
      <TextInput label="Explanation" value={explanation} onChangeText={setExplanation} multiline style={{marginBottom:8, backgroundColor:'#fff'}} />
      <Button mode="contained" onPress={handleCreate}>Create</Button>
    </View>
  );
}
