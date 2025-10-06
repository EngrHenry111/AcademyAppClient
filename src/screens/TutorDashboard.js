import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import { listQuestions } from '../utils/api';
import { Button, Card } from 'react-native-paper';

export default function TutorDashboard({ navigation }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{ load(); }, []);

  const load = async ()=>{
    try{
      const res = await listQuestions();
      setQuestions(res.data);
    }catch(err){
      Alert.alert('Error', 'Failed to load');
    }finally{ setLoading(false); }
  };

  return (
    <View style={{flex:1, padding:12, backgroundColor:'#f6f8ff'}}>
      <Button mode="contained" onPress={()=>navigation.navigate('Create')}>Create Question</Button>
      <FlatList data={questions} keyExtractor={item=>item._id} renderItem={({item})=>(
        <Card style={{marginVertical:6, padding:8}}>
          <Card.Title title={`${item.subject} (${item.examType})`} />
          <Card.Content>
            <Text>{item.questionText}</Text>
          </Card.Content>
        </Card>
      )} />
    </View>
  );
}
