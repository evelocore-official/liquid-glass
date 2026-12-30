import { useRef } from 'react';
import { GlassBox } from './GlassBox';
import { GlassButton } from './GlassButton';

export function GlassDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <GlassButton onClick={() => ref.current!.showModal()}>Open dialog</GlassButton>
      <dialog ref={ref} className="g-dialog" aria-label="Glass dialog">
        <GlassBox className="w-72 text-center">
          <p className="mb-4 text-lg font-bold">Glass dialog</p>
          <button type="button" className="spring rounded-full bg-white px-6 py-2 font-semibold text-black" onClick={() => ref.current!.close()}>Close</button>
        </GlassBox>
      </dialog>
    </>
  );
}
