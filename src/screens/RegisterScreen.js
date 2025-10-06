import React, { useState, useContext } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, Title } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);

  const handleRegister = async () => {
    setLoading(true);
    try {
      await register({ name, email, password, role });
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <View style={styles.container}>
      <Title style={{marginBottom:12}}>Create account</Title>
      <TextInput label="Full name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={styles.input} />
      <TextInput label="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <View style={{flexDirection:'row', justifyContent:'space-between', marginVertical:8}}>
        <Button mode={role==='student'?'contained':'outlined'} onPress={()=>setRole('student')}>Student</Button>
        <Button mode={role==='tutor'?'contained':'outlined'} onPress={()=>setRole('tutor')}>Tutor</Button>
      </View>
      <Button mode="contained" onPress={handleRegister} loading={loading} style={styles.btn}>Register</Button>

      <View style={styles.row}>
        <Text>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}><Text style={{color:'#4b7bec', marginLeft:8}}>Login</Text></TouchableOpacity>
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
