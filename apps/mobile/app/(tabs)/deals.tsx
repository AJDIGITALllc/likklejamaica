import { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
export default function Deals(){
  const [deals,setDeals] = useState<any[]>([]);
  useEffect(()=>{ (async()=>{ const snap = await getDocs(collection(db,'deals')); setDeals(snap.docs.map(d=>({id:d.id,...d.data()}))); })(); },[]);
  return <ScrollView style={{padding:12}}><Text style={{fontSize:18}}>Deals</Text><Text>{JSON.stringify(deals,null,2)}</Text></ScrollView>;
}
