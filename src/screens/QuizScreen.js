import React, { useEffect, useState, useContext } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import QuestionCard from '../components/QuestionCard';
import * as api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

export default function QuizScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    load();
  },[]);

  const load = async ()=>{
    try{
      const res = await api.fetchRandomQuestions('Mathematics', 5);
      setQuestions(res.data);
    }catch(err){
      Alert.alert('Error', 'Failed to load questions');
    }finally{ setLoading(false); }
  };

  const handleSelect = (optIndex)=>{
    setSelected({...selected, [index]: optIndex});
  };

  const handleNext = async ()=>{
    if (index < questions.length -1){
      setIndex(index+1);
      return;
    }

    const answers = questions.map((q,i)=>{
      const selIdx = selected[i];
      const optionText = q.options[selIdx] || '';
      const letter = optionText.trim().charAt(0); // assumes "A. ..." format
      return { questionId: q._id, selected: letter };
    });

    try{
      const payload = { userId: user.id, subject: questions[0]?.subject || 'Mathematics', answers };
      const res = await api.submitExam(payload);
      navigation.navigate('Result', { result: res.data });
    }catch(err){
      Alert.alert('Error', 'Failed to submit answers');
    }
  };

  if (loading) return <View style={{flex:1, justifyContent:'center', alignItems:'center'}}><Text>Loading...</Text></View>;

  const q = questions[index];
  return (
    <View style={{flex:1, padding:12, backgroundColor:'#f6f8ff'}}>
      <Text style={{textAlign:'center', marginBottom:8}}>Question {index+1} / {questions.length}</Text>
      <QuestionCard question={q} selectedIndex={selected[index]} onSelect={handleSelect} />
      <View style={{margin:12}}>
        <Button title={index === questions.length-1 ? 'Submit' : 'Next'} onPress={handleNext} />
      </View>
    </View>
  );
}
