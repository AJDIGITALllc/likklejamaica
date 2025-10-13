import React, { useCallback, useState } from 'react';
import { GiftedChat, IMessage } from 'react-native-gifted-chat';
import { httpsCallable, getFunctions } from 'firebase/functions';
import { auth } from '../lib/firebase';

export default function ChatScreen(){
  const [messages, setMessages] = useState<IMessage[]>([]);
  const send = useCallback(async (m: IMessage[] = []) => {
    setMessages(prev => GiftedChat.append(prev, m));
    try {
      const fn = httpsCallable(getFunctions(), 'logChatIntent');
      await fn({ intent: 'free_text', freeText: m[0]?.text || '' });
    } catch {}
  }, []);
  return <GiftedChat
    messages={messages}
    onSend={send}
    user={{ _id: auth.currentUser?.uid || 'anon' }}
    placeholder="Ask about deals…"
  />;
}
