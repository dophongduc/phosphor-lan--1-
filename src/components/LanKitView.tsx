import { useState } from 'react';
import {
  LAN_KIT_HOW_IT_WORKS,
  LAN_KIT_INDEX_HTML,
  LAN_KIT_README,
  LAN_KIT_REQUIREMENTS,
  LAN_KIT_SERVER_PY,
  LAN_KIT_TREE,
  LAN_KIT_WINDOWS_STEPS,
} from '../lib/lanKit';
import { triggerDownload } from '../lib/format';
import { CheckIcon, CopyIcon, DownloadIcon } from './Icons';

type KitFileTab = 'server.py' | 'static/index.html' | 'requirements.txt' | 'README.md';

const KIT_FILES: Record<KitFileTab, { downloadName: string; mime: string; content: string }> = {
  'server.py': { downloadName: 'server.py', mime: 'text/x-python;charset=utf-8', content: LAN_KIT_SERVER_PY },
  'static/index.html': { downloadName: 'index.html', mime: 'text/html;charset=utf-8', content: LAN_KIT_INDEX_HTML },
  'requirements.txt': { downloadName: 'requirements.txt', mime: 'text/plain;charset=utf-8', content: LAN_KIT_REQUIREMENTS },
  'README.md': { downloadName: 'README.md', mime: 'text/markdown;charset=utf-8', content: LAN_KIT_README },
};

export function LanKitView() {
  const [activeTab, setActiveTab] = useState<KitFileTab>('server.py');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function copy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  }

  function downloadAll() {
    triggerDownload('requirements.txt', LAN_KIT_REQUIREMENTS);
    setTimeout(() => triggerDownload('server.py', LAN_KIT_SERVER_PY, 'text/x-python;charset=utf-8'), 150);
    setTimeout(() => triggerDownload('index.html', LAN_KIT_INDEX_HTML, 'text/html;charset=utf-8'), 300);
    setTimeout(() => triggerDownload('README.md', LAN_KIT_README, 'text/markdown;charset=utf-8'), 450);
  }

  const currentFile = KIT_FILES[activeTab];

  return (
    <div className="md-scroll flex-1 overflow-y-auto bg-transparent px-4 py-5 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--md-sys-color-on-surface)]">
              Offline Windows &amp; LAN Kit
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
              Python (FastAPI + WebSockets) with UDP broadcast auto-discovery and a standalone single-file offline chat client for Windows 11, Linux, macOS, Android, and iOS.
            </p>
          </div>
          <button
            type="button"
            onClick={downloadAll}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-[28px] bg-[var(--md-sys-color-primary)] px-5 text-xs font-medium text-[var(--md-sys-color-on-primary)] whitespace-nowrap"
          >
            <DownloadIcon className="h-4 w-4" />
            Download All Files
          </button>
        </div>

        <section className="rounded-[24px] bg-[var(--md-sys-color-surface-container)] p-5">
          <h2 className="mb-3 text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
            1. Folder Structure
          </h2>
          <pre className="overflow-x-auto rounded-[16px] bg-[var(--md-sys-color-surface-container-low)] p-4 font-mono-data text-xs leading-relaxed text-[var(--md-sys-color-on-surface)] md-scroll">
            {LAN_KIT_TREE}
          </pre>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="px-1 text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
            2. How It Works
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {LAN_KIT_HOW_IT_WORKS.map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] bg-[var(--md-sys-color-surface-container)] p-5"
              >
                <div className="text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
                  {item.title}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[24px] bg-[var(--md-sys-color-surface-container)] p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
              3. Complete Starter Code
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copy(activeTab, currentFile.content)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[28px] bg-[var(--md-sys-color-surface-container-high)] px-4 text-xs font-medium text-[var(--md-sys-color-on-surface)] whitespace-nowrap"
              >
                {copiedId === activeTab ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                {copiedId === activeTab ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={() => triggerDownload(currentFile.downloadName, currentFile.content, currentFile.mime)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[28px] bg-[var(--md-sys-color-secondary-container)] px-4 text-xs font-medium text-[var(--md-sys-color-on-secondary-container)] whitespace-nowrap"
              >
                <DownloadIcon className="h-3.5 w-3.5" />
                {currentFile.downloadName}
              </button>
            </div>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {(Object.keys(KIT_FILES) as KitFileTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-[38px] rounded-[28px] px-4 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]'
                    : 'bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <pre className="max-h-[440px] overflow-auto rounded-[16px] bg-[var(--md-sys-color-surface-container-low)] p-4 font-mono-data text-xs leading-relaxed text-[var(--md-sys-color-on-surface)] md-scroll">
            {currentFile.content}
          </pre>
        </section>

        <section className="rounded-[24px] bg-[var(--md-sys-color-surface-container)] p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
              4. Windows 11 Run Instructions
            </h2>
            <button
              type="button"
              onClick={() => copy('win', LAN_KIT_WINDOWS_STEPS)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[28px] bg-[var(--md-sys-color-surface-container-high)] px-4 text-xs font-medium text-[var(--md-sys-color-on-surface)] whitespace-nowrap"
            >
              {copiedId === 'win' ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
              {copiedId === 'win' ? 'Copied' : 'Copy Commands'}
            </button>
          </div>
          <pre className="overflow-x-auto rounded-[16px] bg-[var(--md-sys-color-surface-container-low)] p-4 font-mono-data text-xs leading-relaxed text-[var(--md-sys-color-on-surface)] md-scroll">
            {LAN_KIT_WINDOWS_STEPS}
          </pre>
        </section>
      </div>
    </div>
  );
}
