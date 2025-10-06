import React, { useState, useContext } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, Title } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await login({ email, password });
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <View style={styles.container}>
      <Title style={{marginBottom:12}}>ExamPrep</Title>
      <Text style={{marginBottom:8, color:'#666'}}>Smart, local exam practice</Text>
      <TextInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={styles.input} />
      <TextInput label="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <Button mode="contained" onPress={handleLogin} loading={loading} style={styles.btn}>Login</Button>

      <View style={styles.row}>
        <Text>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}><Text style={{color:'#4b7bec', marginLeft:8}}>Register</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:20, backgroundColor:'#f6f8ff' },
  input: { marginBottom:12, backgroundColor:'#fff' },
  btn: { marginTop:10 },
  row: { flexDirection:'row', justifyContent:'center', marginTop:16 }
});
