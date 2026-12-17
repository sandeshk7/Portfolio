import { useEffect, useRef } from 'react';
import { mountScene, type Scene } from '../tsukuyomi/scene';

interface Props {
  open: boolean;
  instant?: boolean;
  /** How solid the tree is, 0 to 1. */
  presence?: number;
  /** Where the moon sits, from 0 at the top to 1. */
  centre?: number;
}

/** The live backdrop. Without WebGL the page keeps its dark ground and a plain red glow. */
export default function MoonScene({ open, instant, presence, centre }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);

  useEffect(() => {
    scene.current = mountScene(canvas.current!, { presence, centre });
    return () => scene.current?.destroy();
  }, [presence, centre]);

  useEffect(() => {
    if (open) scene.current?.begin(instant);
  }, [open, instant]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="absolute inset-0 size-full bg-[radial-gradient(circle_at_50%_35%,var(--color-maroon),var(--color-void)_55%)]"
    />
  );
}
