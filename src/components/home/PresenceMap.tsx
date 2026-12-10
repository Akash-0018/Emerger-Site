"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { PRESENCE_LOCATIONS } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import { ANIMATION_TIMING } from "@/lib/constants";
import styles from "./PresenceMap.module.scss";

interface TweenState {
  fx: number;
  tx: number;
  fy: number;
  ty: number;
  t0: number;
  d: number;
}

interface PresenceMapState {
  active: number;
  shown: boolean;
  dwell: number;
  userPaused: boolean;
  hover: boolean;
  lit: number;
  sv: number;
  camX: number;
  camY: number;
  pxv: number;
  tw: TweenState | null;
  isVisible: boolean;
}

const ROWS: number[][] = [
  [5,21,22,23,24,25,26,30,31,33,34,35,36,37,38,39,48,49,50,51,52,53,54,55,56,57,58,59,60,80,81,92,93,98,99,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132],
  [3,4,5,6,7,8,22,23,24,25,26,27,30,31,34,35,36,37,38,39,40,41,47,48,49,50,51,52,53,54,55,56,57,58,59,79,80,81,98,99,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],
  [2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,22,23,24,25,26,27,29,31,32,35,38,39,40,41,49,50,51,52,53,54,55,56,57,58,59,78,79,80,81,82,83,95,96,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,25,29,31,32,33,34,35,39,40,41,48,49,50,51,52,53,54,55,56,57,58,77,78,79,80,81,82,83,84,85,94,95,96,97,99,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,38,40,41,42,48,49,50,51,52,53,54,55,76,77,78,79,80,81,82,83,84,85,86,88,90,91,92,93,94,95,96,97,98,99,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,40,41,42,43,48,49,50,51,52,53,54,55,76,77,78,79,80,81,82,83,84,85,86,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,39,40,41,43,48,49,50,51,52,53,60,61,62,63,75,76,77,78,80,81,82,83,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,38,39,40,41,42,48,49,50,51,52,61,62,63,74,75,76,77,78,80,81,82,83,85,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,34,36,40,41,42,49,50,51,52,74,75,76,77,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,35,41,49,50,51,72,73,74,75,76,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138],
  [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,38,39,50,51,72,73,74,75,76,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,136,138],
  [2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,38,39,40,51,72,73,74,75,76,77,79,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,137,138],
  [4,5,6,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,38,39,40,43,72,73,75,76,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,136],
  [5,6,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,38,39,40,41,42,43,75,76,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,135,136],
  [4,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,38,39,40,41,42,43,68,73,75,76,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,134,135,136],
  [2,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,38,39,40,41,42,43,44,45,68,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,134,135,136],
  [17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,38,39,40,41,42,43,44,45,46,66,69,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,134,135],
  [17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,38,39,40,41,42,43,44,45,46,66,68,69,70,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127],
  [18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,46,68,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127],
  [18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,46,47,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,69,70,71,72,73,74,76,77,78,79,80,81,86,87,88,89,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,69,70,71,72,74,76,77,78,79,80,81,86,87,88,89,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,129],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,66,67,68,69,70,75,78,79,80,81,87,88,89,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,66,67,68,69,73,76,77,78,79,81,82,83,84,85,86,87,88,89,90,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,128],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,66,67,68,69,79,81,82,83,84,85,86,87,88,89,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,122],
  [20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,67,70,71,72,73,79,82,83,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,122,123,126,127],
  [20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,67,68,69,70,71,72,73,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,122,124,125,126],
  [22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,66,67,68,69,70,71,72,73,74,75,79,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,124],
  [22,23,24,25,26,27,28,29,30,31,32,33,34,35,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119],
  [24,25,26,27,28,29,36,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119],
  [23,25,26,27,28,29,36,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,85,86,87,88,89,90,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119],
  [24,26,27,28,29,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,86,87,88,89,90,91,92,93,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118],
  [26,27,28,29,37,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,86,87,88,89,90,91,92,93,94,99,100,101,102,103,104,105,108,109,110,111,112,113,114,115],
  [5,27,28,29,32,33,40,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,87,88,89,90,91,92,93,100,101,102,103,104,109,110,111,112,113,115],
  [28,29,30,31,32,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,88,89,90,91,92,100,101,102,103,109,110,111,112,113,120],
  [32,33,34,35,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,88,89,90,101,102,110,111,112,113,114],
  [34,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,101,102,112,113,114,121],
  [35,39,41,42,43,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,102,113],
  [36,38,39,40,41,42,43,44,45,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,103,111,121],
  [38,39,40,41,42,43,44,45,46,47,66,67,68,69,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,109,111,112,118],
  [38,39,40,41,42,43,44,45,46,47,48,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,110,112,116,117,118],
  [37,38,39,40,41,42,43,44,45,46,47,48,74,75,76,77,78,79,80,81,82,83,84,85,86,87,111,112,115,116,117,118],
  [37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,74,75,76,77,78,79,80,81,82,83,84,85,86,112,116,117,119,125,126,127],
  [36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,75,76,77,78,79,80,81,82,83,84,85,113,119,120,126,127,128,129],
  [37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,75,76,77,78,79,80,81,82,83,84,85,114,115,116,127,128,129,130],
  [38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,75,76,77,78,79,80,81,82,83,84,85,119,121,131],
  [38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,76,77,78,79,80,81,82,83,84,85,86],
  [38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,75,76,77,78,79,80,81,82,83,84,85,86,90,122,124,125],
  [40,41,42,43,44,45,46,47,48,49,50,51,52,53,75,76,77,78,79,80,81,82,83,84,85,88,89,90,121,122,123,124,125,126,128,129],
  [41,42,43,44,45,46,47,48,49,50,51,52,53,75,76,77,78,79,80,81,82,83,84,88,89,120,121,122,123,124,125,126,127,128,129,130],
  [41,42,43,44,45,46,47,48,49,50,51,52,76,77,78,79,80,81,82,83,84,88,89,118,119,120,121,122,123,124,125,126,127,128,129,130,131,138],
  [41,42,43,44,45,46,47,48,49,50,76,77,78,79,80,81,82,83,84,88,89,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131],
  [41,42,43,44,45,46,47,48,49,76,77,78,79,80,81,82,83,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132],
  [41,42,43,44,45,46,47,48,49,76,77,78,79,80,81,82,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132],
  [40,41,42,43,44,45,46,47,48,77,78,79,80,81,82,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132],
  [40,41,42,43,44,45,46,47,48,78,79,80,81,118,119,120,121,122,125,126,127,128,129,130,131,132],
  [40,41,42,43,44,45,46,47,78,118,119,127,128,129,130,131,132],
  [40,41,42,43,44,45,128,129,130,131],
  [40,41,42,43,44,45,128,129,130],
  [40,41,42,43],
  [39,40,41,42,130],
  [40,41,42,130],
  [39,40,41],
  [39,40,41],
  [39,40,41],
  [39,40,41],
  [39,40,41,45],
  [39,40,41],
  [40,41,42],
];

const PTS: number[] = [];
ROWS.forEach((r, y) => r.forEach((x) => PTS.push(x, y)));

const P = 148.9;
const DWELL = ANIMATION_TIMING.DWELL_MS;

export function PresenceMap({ onOpenContact }: { onOpenContact: () => void }) {
  const { ref: sectionRef, visible: sectionVisible } =
    useReveal<HTMLElement>(0.15, false);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const perspRef = useRef<HTMLDivElement>(null);
  const cwRef = useRef<HTMLDivElement>(null);
  const mkRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dotFillRefs = useRef<(HTMLElement | null)[]>([]);
  const cardBarRef = useRef<HTMLElement>(null);

  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [localTime, setLocalTime] = useState("");

  const stateRef = useRef<PresenceMapState>({
    active: 0,
    shown: false,
    dwell: 0,
    userPaused: false,
    hover: false,
    lit: 0.3,
    sv: 0,
    camX: PRESENCE_LOCATIONS[0].x - 45,
    camY: PRESENCE_LOCATIONS[0].y,
    pxv: PRESENCE_LOCATIONS[0].x - 45,
    tw: null,
    isVisible: true,
  });

  useEffect(() => {
    stateRef.current.userPaused = userPaused;
  }, [userPaused]);

  const go = useCallback((idx: number) => {
    const s = stateRef.current;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.active = idx;
    s.shown = false;
    s.dwell = 0;
    setActive(idx);
    setShown(false);

    const loc = PRESENCE_LOCATIONS[idx];
    const tx = loc.x + P * Math.ceil((s.camX - loc.x) / P + 0.02);
    const dist = Math.abs(tx - s.camX);
    s.tw = {
      fx: s.camX,
      tx,
      fy: s.camY,
      ty: loc.y,
      t0: performance.now(),
      d: rm ? 1 : Math.max(1500, Math.min(3200, dist * 17)),
    };
  }, []);

  const manual = (idx: number) => {
    const s = stateRef.current;
    if (idx === s.active && (s.shown || s.tw)) return;
    go(idx);
  };

  useEffect(() => {
    const updateClock = () => {
      const loc = PRESENCE_LOCATIONS[active];
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: loc.tz,
        }).format(new Date());
        setLocalTime(`${formatted} local`);
      } catch {
        setLocalTime("");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [active]);

  useEffect(() => {
    const stage = stageRef.current;
    const cv = canvasRef.current;
    const persp = perspRef.current;
    const cw = cwRef.current;
    if (!stage || !cv || !persp || !cw) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let c = 12;
    let cy = 0;

    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = stage.clientWidth;
      H = stage.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      c = Math.max(7, Math.min(13, W / 46));
      cy = H * 0.62;
      cw.style.bottom = `${H - cy + 48}px`;
    };

    const ro = new ResizeObserver(size);
    ro.observe(stage);
    size();

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(stage);

    go(0);

    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    let last = performance.now();
    let rafId = 0;

    const frame = (ts: number) => {
      const s = stateRef.current;
      const dt = Math.min(50, ts - last);
      last = ts;

      if (s.isVisible) {
        if (s.tw) {
          const k = (ts - s.tw.t0) / s.tw.d;
          if (k >= 1) {
            s.camX = s.tw.tx;
            s.camY = s.tw.ty;
            s.tw = null;
            s.shown = true;
            s.dwell = 0;
            setShown(true);
          } else {
            const e = ease(Math.max(0, k));
            s.camX = s.tw.fx + (s.tw.tx - s.tw.fx) * e;
            s.camY = s.tw.fy + (s.tw.ty - s.tw.fy) * e;
          }
          dotFillRefs.current.forEach((el) => {
            if (el) el.style.width = "0%";
          });
        } else if (s.shown) {
          if (!(s.userPaused || s.hover)) {
            s.dwell += dt;
          }
          const p = Math.min(1, s.dwell / DWELL);
          if (cardBarRef.current) {
            cardBarRef.current.style.width = `${p * 100}%`;
          }
          const activeDot = dotFillRefs.current[s.active];
          if (activeDot) {
            activeDot.style.width = `${p * 100}%`;
          }
          if (s.dwell >= DWELL) {
            if (activeDot) activeDot.style.width = "0%";
            go((s.active + 1) % PRESENCE_LOCATIONS.length);
          }
        }

        const v = ((s.camX - s.pxv) / Math.max(1, dt)) * 1000;
        s.pxv = s.camX;
        s.sv += (v - s.sv) * 0.1;
        const rot = Math.max(-9, Math.min(9, s.sv * 0.055));
        persp.style.transform = `perspective(1500px) rotateX(${
          rm ? 0 : 5
        }deg) rotateY(${rm ? 0 : rot}deg)`;

        s.lit += ((s.shown ? 1 : 0.25) - s.lit) * 0.05;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const cx = W / 2;
        const ax = PRESENCE_LOCATIONS[s.active].x;
        const ay = PRESENCE_LOCATIONS[s.active].y;
        let adx = ax - s.camX;
        adx -= P * Math.round(adx / P);

        for (let i = 0; i < PTS.length; i += 2) {
          const x = PTS[i];
          const y = PTS[i + 1];
          let dx = x - s.camX;
          dx -= P * Math.round(dx / P);
          const sx = cx + dx * c;
          if (sx < -12 || sx > W + 12) continue;
          const sy = cy + (y - s.camY) * c;
          if (sy < -12 || sy > H + 12) continue;

          const f = 1 - Math.pow(Math.abs(sx - cx) / (W / 2), 2) * 0.55;
          const gd = Math.hypot(dx - adx, y - ay);
          const g = Math.max(0, 1 - gd / 12) * s.lit;
          const r = c * 0.27 * (0.86 + 0.22 * f);

          ctx.fillStyle =
            g > 0.02
              ? `rgba(${(122 - 100 * g) | 0},${(130 - 50 * g) | 0},${
                  (148 + 97 * g) | 0
                },${0.45 + 0.5 * f})`
              : `rgba(122,130,148,${0.3 + 0.62 * f})`;

          ctx.beginPath();
          ctx.arc(sx, sy, r * (1 + g * 0.25), 0, Math.PI * 2);
          ctx.fill();
        }

        PRESENCE_LOCATIONS.forEach((loc, idx) => {
          const mk = mkRefs.current[idx];
          if (!mk) return;
          let dx = loc.x - s.camX;
          dx -= P * Math.round(dx / P);
          const sx = cx + dx * c;
          const sy = cy + (loc.y - s.camY) * c;
          const o = Math.max(
            0,
            Math.min(1, 1.35 - (Math.abs(sx - cx) / (W / 2)) * 1.3)
          );
          mk.style.transform = `translate(${sx}px,${sy}px)`;
          mk.style.opacity = String(o);
          mk.style.pointerEvents = o < 0.25 ? "none" : "auto";
        });
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [go]);

  const currentLoc = PRESENCE_LOCATIONS[active];

  return (
    <section id="presence" ref={sectionRef} className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.blob} />

        <div className={styles.grid}>
          <div
            className={`${styles.leftCol} ${
              sectionVisible ? styles.visible : styles.hidden
            }`}
          >
            <div className={styles.eyebrow}>
              <i />
              Our Presence
            </div>

            <h2 className={styles.heading}>
              <span className={styles.headingNoWrap}>
                <em className={styles.headingAccent}>Connecting</em> Businesses
              </span>
              <br />
              Across Borders.
            </h2>

            <p className={styles.lead}>
              USA-headquartered, globally connected, delivering technology
              expertise and innovation worldwide.
            </p>

            <div className={styles.tabsGrid}>
              {PRESENCE_LOCATIONS.map((loc, i) => {
                const isOn = i === active;
                return (
                  <button
                    key={loc.k}
                    type="button"
                    onClick={() => manual(i)}
                    className={`${styles.tabBtn} ${isOn ? styles.tabOn : ""}`}
                  >
                    <span
                      className={`${styles.tabDash} ${
                        isOn ? styles.tabDashOn : ""
                      }`}
                    />
                    {loc.k}
                    <small className={styles.tabNum}>0{i + 1}</small>
                  </button>
                );
              })}
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Play autoplay" : "Pause autoplay"}
                className={styles.playBtn}
              >
                {userPaused ? (
                  <Play size={14} fill="currentColor" />
                ) : (
                  <Pause size={14} fill="currentColor" />
                )}
              </button>

              <div className={styles.dots}>
                {PRESENCE_LOCATIONS.map((loc, i) => (
                  <button
                    key={loc.k}
                    type="button"
                    aria-label={loc.k}
                    onClick={() => manual(i)}
                    className={styles.dotBtn}
                  >
                    <b
                      ref={(el) => {
                        dotFillRefs.current[i] = el;
                      }}
                      className={styles.dotFill}
                    />
                  </button>
                ))}
              </div>

              <span className={styles.counter}>
                0{active + 1} / 0{PRESENCE_LOCATIONS.length}
              </span>
            </div>
          </div>

          <div
            ref={stageRef}
            onMouseEnter={() => {
              stateRef.current.hover = true;
            }}
            onMouseLeave={() => {
              stateRef.current.hover = false;
            }}
            className={`${styles.stage} ${
              sectionVisible ? styles.stageVisible : styles.stageHidden
            }`}
          >
            <div className={styles.ringOuter} />
            <div className={styles.ringInner} />
            <div className={styles.glow} />

            <div ref={perspRef} className={styles.persp}>
              <canvas ref={canvasRef} className={styles.canvas} />
            </div>

            <div className={styles.markersLayer}>
              {PRESENCE_LOCATIONS.map((loc, i) => {
                const isOn = i === active && shown;
                return (
                  <button
                    key={loc.k}
                    ref={(el) => {
                      mkRefs.current[i] = el;
                    }}
                    type="button"
                    aria-label={loc.k}
                    onClick={() => manual(i)}
                    className={styles.markerBtn}
                  >
                    {isOn && (
                      <>
                        <span className={styles.radarRing} />
                        <span
                          className={`${styles.radarRing} ${styles.radarDelay}`}
                        />
                      </>
                    )}
                    <span
                      className={`${styles.markerDot} ${
                        isOn ? styles.markerDotHidden : ""
                      }`}
                    />
                    <span className={styles.markerTooltip}>{loc.k}</span>
                    <svg
                      className={`${styles.pinSvg} ${
                        isOn ? styles.pinSvgActive : ""
                      }`}
                      viewBox="0 0 32 40"
                    >
                      <path
                        d="M16 39C16 39 3 24.5 3 15a13 13 0 0 1 26 0C29 24.5 16 39 16 39Z"
                        fill="#1451f5"
                      />
                      <path
                        d="M10.5 15.5l4 4 7-8"
                        stroke="#fff"
                        strokeWidth="2.6"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                );
              })}
            </div>

            <div ref={cwRef} className={styles.cardWrap}>
              <div
                className={`${styles.floatingCard} ${
                  shown ? styles.floatingCardShow : ""
                }`}
              >
                <div className={styles.cardGlow} />

                <div className={styles.cardMeta}>
                  <span className={styles.codePill}>{currentLoc.code}</span>
                  <span className={styles.tagText}>{currentLoc.tag}</span>
                  <span className={styles.timeBadge}>
                    <b />
                    {localTime}
                  </span>
                </div>

                <h3 className={styles.cityHeading}>
                  {currentLoc.city}
                  <span>{currentLoc.cn}</span>
                </h3>

                {currentLoc.addr && (
                  <p className={styles.address}>{currentLoc.addr}</p>
                )}

                <div className={styles.actions}>
                  {currentLoc.q && (
                    <Link
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        currentLoc.q
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.dirBtn}
                    >
                      Directions ↗
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className={styles.contactBtn}
                  >
                    Contact us ↗
                  </button>
                </div>

                <div className={styles.cardProgressTrack}>
                  <b ref={cardBarRef} className={styles.cardProgressFill} />
                </div>
              </div>

              <div
                aria-hidden="true"
                className={`${styles.tailWrap} ${shown ? styles.tailShow : ""}`}
              >
                <svg
                  width="46"
                  height="15"
                  viewBox="0 0 46 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.tailSvg}
                >
                  <path
                    d="M0 0C13 0 18.5 13.5 23 13.5C27.5 13.5 33 0 46 0H0Z"
                    fill="#0a2ea4"
                  />
                  <path
                    d="M2 0.5C13.5 0.5 19 13.5 23 13.5C27 13.5 32.5 0.5 44 0.5"
                    stroke="rgba(111,176,255,0.35)"
                    strokeWidth="1"
                  />
                </svg>
                <span className={styles.beaconDot} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
