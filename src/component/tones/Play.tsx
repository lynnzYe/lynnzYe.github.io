import * as Tone from "tone";
import { CMScale } from "./Def";

const reverb = new Tone.Reverb({
  decay: 2.2,
  preDelay: 0.01,
  wet: 0.55,
}).toDestination();
const synth = new Tone.Synth({
  oscillator: { type: "sine" },
  envelope: {
    attack: 0.025,
    decay: 0.08,
    sustain: 0.08,
    release: 0.14,
  },
  volume: -28,
}).connect(reverb);

export const playRandomNote = async () => {
  await Tone.start();
  const randomNote = CMScale[Math.floor(Math.random() * CMScale.length)];
  synth.triggerAttackRelease(randomNote, 0.3);
};
