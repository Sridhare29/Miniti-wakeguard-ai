"use client";

import { useEffect, useRef } from "react";
import { useAlarmStore } from "../store/alarmStore";

export default function AlarmChecker() {
  const alarms = useAlarmStore((state) => state.alarms);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/alarm.mp3");
    audioRef.current.loop = true;

    const timer = setInterval(() => {
      const now = new Date();

      const hour = now.getHours();
      const minute = now.getMinutes();

      alarms.forEach((alarm) => {
        if (
          alarm.enabled &&
          alarm.hour === hour &&
          alarm.minute === minute
        ) {
          audioRef.current?.play();
        }
      });
    }, 1000);

    return () => {
      clearInterval(timer);

      audioRef.current?.pause();

      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
    };
  }, [alarms]);

  return null;
}