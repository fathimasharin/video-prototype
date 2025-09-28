import React, {useState} from 'react';
import { register } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    const r = await register({ email, password, name: 'User' });
    if (r.ok) nav('/login');
    else alert(r.error || 'Register failed');
  }

  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h2>Register</h2>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button>Register</button>
    </form>
  );
}
