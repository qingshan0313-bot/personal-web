import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, Maximize2 } from 'lucide-react';
import Lightbox from './Lightbox';
import { Tool } from '../data/tools';

// 自研工具卡片支持截图放大和网页版入口。
export default function ToolCard({ tool }: { tool: Tool }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { shot, stats, url, preview } = tool;

  return (
    <div className="glass h-full rounded-[2rem] p-2.5">
      {shot && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`放大查看 ${tool.name} 界面截图`}
          className="group relative block w-full aspect-video rounded-[1.5rem] overflow-hidden bg-black cursor-zoom-in"
        >
          <img
            src={shot.thumb}
            srcSet={shot.srcSet}
            sizes="(min-width: 768px) 50vw, 100vw"
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            alt={shot.alt}
            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-[1.2s] ease-spring"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className="glass glass-strong absolute top-3 left-3 rounded-full px-3 py-1 text-[12px] font-medium text-white/90">
            {tool.category}
          </span>
          <span className="glass glass-strong absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-spring">
            <Maximize2 className="w-4 h-4" />
          </span>
        </button>
      )}

      {preview && url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`打开 ${tool.name} 网页版（新标签页）`}
          className="group relative block overflow-hidden rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
        >
          <img
            {...preview}
            sizes="(min-width: 1152px) 1084px, (min-width: 768px) calc(100vw - 68px), calc(100vw - 60px)"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-2 text-xs font-medium text-white transition-colors group-hover:bg-black">
            打开网页版
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>
      )}

      <div className="px-4 pt-5 pb-4 space-y-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-[22px] font-semibold tracking-tight">{tool.name}</h3>
            {!shot && (
              <span className="glass glass-strong rounded-full px-3 py-1 text-[12px] font-medium text-white/90">
                {tool.category}
              </span>
            )}
          </div>
          <p className="text-white/55 text-[15px]">{tool.tagline}</p>
        </div>

        <ul className={`grid gap-3 ${preview ? 'md:grid-cols-2 md:gap-x-8' : ''}`}>
          {tool.features.map(feature => (
            <li key={feature} className="flex items-start gap-3 text-white/75 text-[14px] leading-relaxed">
              <span className="mt-0.5 w-5 h-5 rounded-full icon-tile flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-white" strokeWidth={3} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {stats && (
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.08]">
            {stats.map(stat => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold tracking-tight tabular-nums">{stat.value}</p>
                <p className="text-[12px] text-white/45">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
        {url && !preview && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-strong inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 transition-colors"
          >
            打开网页版
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>

      <AnimatePresence>
        {open && shot && (
          <Lightbox title={shot.alt} onClose={close} aspect={shot.width / shot.height} maxWidth={1320}>
            <img src={shot.full} alt={shot.alt} className="absolute inset-0 w-full h-full object-contain" />
          </Lightbox>
        )}
      </AnimatePresence>
    </div>
  );
}
