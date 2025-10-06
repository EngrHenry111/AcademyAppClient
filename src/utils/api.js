import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API = axios.create({
  baseURL: 'http://10.0.2.2:5000/api', // change to your backend or LAN IP for device
  timeout: 10000,
});

API.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

export const register = (payload) => API.post('/auth/register', payload);
export const login = (payload) => API.post('/auth/login', payload);
export const fetchRandomQuestions = (subject, count=5, examType=null) => {
  const exam = examType || 'null';
  return API.get(`/questions/random/${subject}/${count}/${exam}`);
};
export const submitExam = (payload) => API.post('/exams/submit', payload);
export const createQuestion = (payload) => API.post('/questions', payload);
export const listQuestions = (params) => API.get('/questions', { params });

export default API;
