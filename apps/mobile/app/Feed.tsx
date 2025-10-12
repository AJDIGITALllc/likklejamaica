import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Video } from 'expo-av';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { auth, db } from './lib/firebase';
import { emit } from './lib/eventBus';

const SCREEN_HEIGHT = Dimensions.get('window').height;

type ClipDoc = {
  id: string;
  videoUrl?: string;
  score?: number;
  isAd?: boolean;
  clipId?: string;
};

export default function Feed() {
  const [clips, setClips] = useState<ClipDoc[]>([]);

  useEffect(() => {
    let cancelled = false;

    const loadPublicClips = async () => {
      try {
        const clipsQuery = query(collection(db, 'clips'), orderBy('score', 'desc'), limit(30));
        const snapshot = await getDocs(clipsQuery);
        if (!cancelled) {
          setClips(snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as ClipDoc) })));
        }
      } catch {
        // swallow errors in stub implementation
      }
    };

    const loadPersonalizedClips = async (uid: string) => {
      try {
        const feedQuery = query(
          collection(db, 'feeds', uid, 'items'),
          orderBy('rank', 'asc'),
          limit(60)
        );
        const feedSnapshot = await getDocs(feedQuery);
        if (!feedSnapshot.empty) {
          const personalized = feedSnapshot.docs.map((doc) => {
            const data = doc.data() as ClipDoc;
            return {
              id: data.clipId ?? doc.id,
              ...data,
            };
          });
          if (!cancelled) {
            setClips(personalized);
          }
          return true;
        }
      } catch {
        // ignore and fall back to public clips
      }
      return false;
    };

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (cancelled) return;
      if (user) {
        const hasPersonalizedFeed = await loadPersonalizedClips(user.uid);
        if (hasPersonalizedFeed) {
          return;
        }
      }
      await loadPublicClips();
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  return (
    <View style={styles.container}>
      {clips.map((clip) => (
        <VideoCard
          key={clip.id}
          clip={clip}
          onVisible={() =>
            emit({
              type: 'view',
              clipId: clip.id,
              ts: Date.now(),
              meta: { isAd: clip.isAd ?? false },
            })
          }
        />
      ))}
    </View>
  );
}

type VideoCardProps = {
  clip: ClipDoc;
  onVisible: () => void;
};

function VideoCard({ clip, onVisible }: VideoCardProps) {
  const videoRef = useRef<Video>(null);

  useEffect(() => {
    onVisible();
    videoRef.current?.playAsync();
    return () => {
      videoRef.current?.stopAsync();
    };
  }, [onVisible, clip.id]);

  return (
    <View style={styles.card}>
      <Video
        ref={videoRef}
        style={styles.video}
        source={{ uri: clip.videoUrl ?? '' }}
        resizeMode="cover"
        isLooping
      />
      {clip.isAd ? <Text style={styles.sponsoredBadge}>Sponsored</Text> : null}
      {/* TODO: overlay Like/Share/CTA buttons that emit events */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
  },
  card: {
    height: SCREEN_HEIGHT,
  },
  video: {
    height: SCREEN_HEIGHT,
  },
  sponsoredBadge: {
    position: 'absolute',
    top: 48,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: '#fff',
    fontWeight: '600',
    overflow: 'hidden',
  },
});
