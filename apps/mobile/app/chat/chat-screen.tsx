import React, { useCallback, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, KeyboardAvoidingView, StyleSheet } from 'react-native';
import { GiftedChat, IMessage, User } from 'react-native-gifted-chat';
import dayjs from 'dayjs';
import { Stack } from 'expo-router';

const STORAGE_KEY = 'chat_messages';

const CURRENT_USER: User = {
  _id: 1,
  name: 'You',
};

export default function ChatScreen() {
  const [messages, setMessages] = useState<IMessage[]>([]);

  // load saved messages (and revive createdAt into Date)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted) return;
        if (raw) {
          const parsed: IMessage[] = JSON.parse(raw).map((m: any) => ({
            ...m,
            createdAt: new Date(m.createdAt),
          }));
          setMessages(parsed);
        } else {
          // seed with welcome message if nothing saved
          setMessages([
            {
              _id: 1,
              text: `Welcome to Likkle Jamaica chat — ${dayjs().format('MMM D, YYYY h:mm A')}`,
              createdAt: new Date(),
              user: {
                _id: 2,
                name: 'Support',
              },
            },
          ]);
        }
      } catch {
        // ignore load errors; keep defaults
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persistMessages = async (msgs: IMessage[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(msgs));
    } catch {
      // ignore save errors
    }
  };

  const onSend = useCallback((newMessages: IMessage[] = []) => {
    setMessages(previous => {
      const updated = GiftedChat.append(previous, newMessages);
      persistMessages(updated);
      return updated;
    });
  }, []);

  return (
    <>
      <Stack.Screen options={{ title: 'Chat' }} />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <GiftedChat
          messages={messages}
          onSend={msgs => onSend(msgs)}
          user={CURRENT_USER}
          showUserAvatar
          alwaysShowSend
          isTyping={false}
        />
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});