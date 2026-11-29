import { controlBeat, modes, storyBeats } from './productStoryV2.data';

export function InteractiveControlPanel({ mode }: { mode: number | null }) {
  const { title, description } = storyBeats[controlBeat];
  const selected = mode === null ? null : modes[mode];

  return (
    <>
      <h2>{title}</h2>
      {selected ? <p><strong>{selected.name}</strong><br />{selected.description}</p> : <p>{description}</p>}
    </>
  );
}
