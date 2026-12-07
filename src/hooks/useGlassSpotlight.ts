import { useEffect } from 'react';

// 鼠标划过 .glass 元素时，把指针在元素内的坐标写进 CSS 变量，
// 由 index.css 里的 .glass::after 画出跟随的镜面反光。全局只挂一个监听。
export function useGlassSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let current: HTMLElement | null = null;
    let pending: PointerEvent | null = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      const pointer = pending;
      if (!pointer) return;
      const target = pointer.target;
      const el = target instanceof Element ? target.closest<HTMLElement>('.glass') : null;
      const rect = el?.getBoundingClientRect();
      if (el !== current) {
        current?.style.setProperty('--spot', '0');
        current = el;
        el?.style.setProperty('--spot', '1');
      }
      if (!el || !rect) return;
      el.style.setProperty('--mx', `${pointer.clientX - rect.left}px`);
      el.style.setProperty('--my', `${pointer.clientY - rect.top}px`);
    };

    const onMove = (pointer: PointerEvent) => {
      pending = pointer;
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onLeave = () => {
      pending = null;
      cancelAnimationFrame(frame);
      frame = 0;
      current?.style.setProperty('--spot', '0');
      current = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      onLeave();
    };
  }, []);
}
