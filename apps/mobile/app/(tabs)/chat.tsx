import React, { useCallback, useState } from 'react';
import { GiftedChat, IMessage } from 'react-native-gifted-chat';
import { httpsCallable, getFunctions } from 'firebase/functions';
import { auth } from '../../lib/firebase';

export default function ChatTab(){
  const [messages, setMessages] = useState<IMessage[]>([]);
  const onSend = useCallback(async (m: IMessage[] = []) => {
    setMessages(prev => GiftedChat.append(prev, m));
    try { await httpsCallable(getFunctions(),'logChatIntent')({ intent:'free_text', freeText: m[0]?.text || '' }); } catch {}
  }, []);
  return <GiftedChat messages={messages} onSend={onSend} user={{ _id: auth.currentUser?.uid || 'anon' }} />;
}
