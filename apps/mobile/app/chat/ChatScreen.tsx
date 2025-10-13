import React, { useCallback, useLayoutEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { GiftedChat, IMessage } from 'react-native-gifted-chat';
import { auth, functions } from '../lib/firebase';
import { httpsCallable } from 'firebase/functions';

export default function ChatScreen() {
  const user = auth.currentUser;

  if (!user) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ fontSize: 18, marginBottom: 12 }}>Please sign in to use chat.</Text>
      </View>
    );
  }

  const [messages, setMessages] = useState<IMessage[]>([
    {
      _id: 'seed-1',
      text: 'Hey! Ask about deals near you 👋',
      createdAt: new Date(),
      user: { _id: 'bot', name: 'Likkle AI' },
    },
  ]);

  const onSend = useCallback(async (newMsgs: IMessage[] = []) => {
    setMessages((prev) => GiftedChat.append(prev, newMsgs));
    const m = newMsgs[0];
    try {
      const logChatIntent = httpsCallable(functions, 'logChatIntent');
      await logChatIntent({ intent: 'freeText', freeText: m.text });
    } catch (e) {
      console.warn('logChatIntent failed', e);
    }

    setTimeout(() => {
      setMessages((prev) =>
        GiftedChat.append(prev, [
          {
            _id: `bot-${Date.now()}`,
            text: 'Got it! I’ll tailor your feed and deals soon. 🔧',
            createdAt: new Date(),
            user: { _id: 'bot', name: 'Likkle AI' },
          },
        ]),
      );
    }, 600);
  }, []);

  useLayoutEffect(() => {
    setMessages((prev) => [...prev].sort((a, b) => +b.createdAt - +a.createdAt));
  }, []);

  return (
    <GiftedChat
      messages={messages}
      onSend={onSend}
      user={{ _id: user.uid, name: user.email ?? 'You' }}
      placeholder="Ask for today’s deals, cuisines, or neighborhoods…"
      alwaysShowSend
      renderUsernameOnMessage={false}
    />
  );
}
