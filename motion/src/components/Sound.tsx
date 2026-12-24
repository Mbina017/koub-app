import {Html5Audio, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';

// Sound files live in public/audio (made by `npm run sfx`). Swap music by replacing public/audio/music-*.mp3.
export type Cue = {at: number; file: string; volume?: number};

/** Music bed for the whole video with fade in/out, ducked under nothing (keep it quiet: 0.35–0.6). */
export const Music = ({file, volume = 0.5, fadeIn = 1, fadeOut = 2.5}: {file: string; volume?: number; fadeIn?: number; fadeOut?: number}) => {
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <Html5Audio src={staticFile(file)} volume={(f) =>
      volume * interpolate(f, [0, fadeIn * fps, durationInFrames - fadeOut * fps, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
  );
};

/** One-shot sound effects placed at given seconds. */
export const Cues = ({cues}: {cues: Cue[]}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {cues.map((c, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(c.at * fps))} layout="none" name={c.file}>
          <Html5Audio src={staticFile(c.file)} volume={c.volume ?? 1} />
        </Sequence>
      ))}
    </>
  );
};
