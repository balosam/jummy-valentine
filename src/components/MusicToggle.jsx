import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicToggle({ src }) {
  const audioRef = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio(src);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.6;

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [src]);

  function toggle() {
    if (!audioRef.current) return;

    if (!on) {
      audioRef.current.play();
      setOn(true);
    } else {
      audioRef.current.pause();
      setOn(false);
    }
  }

  return (
    <button
      onClick={toggle}
      className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition flex items-center gap-2"
    >
      {on ? (
        <>
          <Volume2 className="text-pink-400" size={18} />
          <span className="text-sm text-white/80">Music on</span>
        </>
      ) : (
        <>
          <VolumeX className="text-white/70" size={18} />
          <span className="text-sm text-white/70">Music off</span>
        </>
      )}
    </button>
  );
}
