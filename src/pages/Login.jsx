import React, {useState} from 'react';
import { login } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    const r = await login({ email, password });
    if (r.token) {
      localStorage.setItem('token', r.token);
      localStorage.setItem('user', JSON.stringify(r.user));
      nav('/');
    } else {
      alert(r.error || 'Login failed');
    }
  }

  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h2>Login</h2>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button>Login</button>
    </form>
  );
}
