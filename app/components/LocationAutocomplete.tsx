'use client';
import { useEffect, useRef, useState } from 'react';

type Suggestion = {
  id: string;
  label: string;
  secondary: string;
  category: string;
};

export default function LocationAutocomplete({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  error = '',
  icon = 'pin',
  inputRef,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (nextVal: string) => void;
  placeholder: string;
  required?: boolean;
  error?: string;
  icon?: 'pin' | 'flag';
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [provider, setProvider] = useState('');
  const [activeIdx, setActiveIdx] = useState(-1);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  useEffect(() => {
    if (!open) return;
    const q = value.trim();
    const timer = window.setTimeout(async () => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setLoading(true);
      try {
        const res = await fetch(`/api/places?q=${encodeURIComponent(q)}`, {
          signal: ctrl.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as { suggestions?: Suggestion[]; provider?: string };
          setSuggestions(Array.isArray(data.suggestions) ? data.suggestions : []);
          setProvider(data.provider || '');
          setActiveIdx(-1);
        }
      } catch {
        /* Preserve manual user input silently if API fails */
      } finally {
        setLoading(false);
      }
    }, q.length < 2 ? 40 : 250);

    return () => window.clearTimeout(timer);
  }, [value, open]);

  function pickSuggestion(item: Suggestion) {
    const fullText = item.secondary && !item.label.includes(item.secondary)
      ? `${item.label}, ${item.secondary}`
      : item.label;
    onChange(fullText);
    setOpen(false);
  }

  const errId = `${id}-error`;
  const listId = `${id}-listbox`;

  return (
    <div className={`loc-auto-root ${error ? 'has-error' : ''}`} ref={rootRef}>
      <label htmlFor={id} className="loc-auto-label">
        <span>{label}</span>
        {required && (
          <span className="req-star" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className={`loc-auto-box ${open ? 'is-focused' : ''} ${error ? 'is-invalid' : ''}`}>
        <span className="loc-auto-ico" aria-hidden="true">
          {icon === 'flag' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          )}
        </span>

        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          value={value}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (!open || !suggestions.length) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActiveIdx((i) => (i + 1) % suggestions.length);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActiveIdx((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
            } else if (e.key === 'Enter' && activeIdx >= 0 && suggestions[activeIdx]) {
              e.preventDefault();
              pickSuggestion(suggestions[activeIdx]);
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
        />

        {value && (
          <button
            type="button"
            className="loc-auto-clear"
            aria-label={`Hapus ${label}`}
            onClick={() => {
              onChange('');
              setOpen(true);
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {open && (
        <div id={listId} role="listbox" className="loc-auto-drop">
          {loading && suggestions.length === 0 ? (
            <div className="loc-auto-empty">Mencari saran lokasi di Indonesia...</div>
          ) : suggestions.length > 0 ? (
            <>
              {suggestions.map((item, idx) => (
                <button
                  key={item.id + idx}
                  type="button"
                  role="option"
                  aria-selected={idx === activeIdx}
                  className={`loc-auto-item ${idx === activeIdx ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pickSuggestion(item);
                  }}
                >
                  <div className="loc-auto-item-copy">
                    <strong>{item.label}</strong>
                    <small>{item.secondary}</small>
                  </div>
                  <span className="loc-auto-cat">{item.category}</span>
                </button>
              ))}
              {provider.startsWith('google') && (
                <div className="loc-auto-powered">Didukung oleh Google Maps</div>
              )}
            </>
          ) : (
            <div className="loc-auto-empty">
              <div>Tidak ditemukan di daftar saran — Anda tetap dapat memakai alamat manual.</div>
              {value.trim() && (
                <button
                  type="button"
                  className="loc-auto-manual-btn"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setOpen(false);
                  }}
                >
                  Gunakan “{value.trim()}”
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {error && (
        <p id={errId} className="field-err-msg" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
