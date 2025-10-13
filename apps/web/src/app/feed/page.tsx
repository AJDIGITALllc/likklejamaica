'use client';

import { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { emit } from '@/lib/eventBus';

type ClipDoc = {
  id: string;
  videoUrl?: string;
  score?: number;
  isAd?: boolean;
  clipId?: string;
};

export default function FeedPage() {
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
    <div className="h-screen w-screen overflow-y-scroll snap-y snap-mandatory">
      {clips.map((clip) => (
        <Clip key={clip.id} clip={clip} />
      ))}
    </div>
  );
}

type ClipProps = {
  clip: ClipDoc;
};

function Clip({ clip }: ClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    emit({ type: 'view', clipId: clip.id, ts: Date.now(), meta: { isAd: clip.isAd ?? false } });
    videoRef.current?.play();
  }, [clip.id]);

  return (
    <section className="relative h-screen w-full snap-start">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={clip.videoUrl ?? ''}
        muted
        loop
        playsInline
      />
      {clip.isAd ? (
        <span className="absolute right-4 top-12 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          Sponsored
        </span>
      ) : null}
      {/* TODO: Like/Share/CTA buttons that emit events */}
    </section>
  );
}
