import { useState } from 'react';
import styled from 'styled-components';
import { PedAppearance, PedHeadBlend, PedFaceFeatures } from './interfaces';
import { useNuiState } from '../../hooks/nuiState';
import { getFaceTransferTexts } from './faceTransferLocales';

type FaceData = Pick<PedAppearance, 'headBlend' | 'faceFeatures'>;
type Mode = 'import' | 'export';

const Panel = styled.div`
  position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
  z-index: 100; width: min(520px, calc(100vw - 32px)); box-sizing: border-box;
  padding: 22px; border: 1px solid rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.2);
  border-radius: ${props => props.theme.borderRadius || '4px'};
  background: linear-gradient(rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.12)),
    rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.94);
  color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 1);
  box-shadow: 0 16px 50px #0009;
  font-family: inherit;
  h2 { margin: 0 0 8px; font-size: 20px; }
  p { margin: 0 0 14px; font-size: 13px; opacity: 0.75; }
  textarea { box-sizing: border-box; width: 100%; height: 260px; resize: vertical;
    padding: 12px; border: 1px solid rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.25);
    border-radius: ${props => props.theme.borderRadius || '4px'};
    outline: none; background: linear-gradient(rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.06)),
      rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.82);
    color: inherit; font: 12px/1.5 monospace; }
  textarea:focus { border-color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.7); }
  footer { display: flex; align-items: center; justify-content: flex-end; gap: 10px; margin-top: 12px; }
  button { padding: 9px 14px; border: 1px solid #bdf611; border-radius: ${props => props.theme.borderRadius || '4px'};
    background: rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.7);
    color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.9);
    cursor: pointer; transition: transform 0.2s; }
  button:hover { transform: scale(1.05); }
  button:active { transform: scale(0.95); }
  button.primary { font-weight: 700; }
  .error { color: #ff9d9d; margin-top: 8px; font-size: 12px; }
`;

const validSection = (input: unknown, current: Record<string, number>, blend: boolean) => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return false;
  const values = input as Record<string, unknown>;
  return Object.keys(current).every(key => {
    const value = values[key];
    if (typeof value !== 'number' || !Number.isFinite(value)) return false;
    if (blend) return key.endsWith('Mix') ? value >= 0 && value <= 1 : Number.isInteger(value) && value >= 0 && value <= 45;
    return value >= -1 && value <= 1;
  });
};

interface Props { mode: Mode; data: FaceData; onClose: () => void; onImport: (face: FaceData) => Promise<void>; }

export default function FaceTransfer({ mode, data, onClose, onImport }: Props) {
  const { locales } = useNuiState();
  const texts = getFaceTransferTexts(locales?.faceTransferLocale);
  const [value, setValue] = useState(mode === 'export' ? JSON.stringify({ headBlend: data.headBlend, faceFeatures: data.faceFeatures }, null, 2) : '');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const importFace = async () => {
    try {
      const parsed = JSON.parse(value);
      if (!parsed || typeof parsed !== 'object' ||
          !validSection(parsed.headBlend, data.headBlend as unknown as Record<string, number>, true) ||
          !validSection(parsed.faceFeatures, data.faceFeatures as unknown as Record<string, number>, false)) {
        throw new RangeError('Invalid face data');
      }
      await onImport({ headBlend: parsed.headBlend as PedHeadBlend, faceFeatures: parsed.faceFeatures as PedFaceFeatures });
      onClose();
    } catch (cause) { setError(cause instanceof SyntaxError ? texts.invalidJson : cause instanceof RangeError ? texts.invalidData : texts.importFailed); }
  };
  const copy = async () => {
    try {
      let copiedToClipboard = false;
      if (navigator.clipboard?.writeText) {
        try { await navigator.clipboard.writeText(value); copiedToClipboard = true; }
        catch { /* FiveM NUI may deny the async clipboard API; use the selection fallback. */ }
      }
      if (!copiedToClipboard) {
        const field = document.createElement('textarea');
        field.value = value;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.left = '-9999px';
        document.body.appendChild(field);
        field.focus();
        field.select();
        try { copiedToClipboard = document.execCommand('copy'); }
        finally { document.body.removeChild(field); }
      }
      if (!copiedToClipboard) throw new Error('Kopyalama başarısız.');
      setCopied(true); setError('');
    }
    catch { setError(texts.copyFailed); }
  };
  return <Panel role="dialog" aria-modal="true" aria-label={mode === 'import' ? texts.importTitle : texts.exportTitle}>
    <h2>{mode === 'import' ? texts.import : texts.export}</h2>
    <p>{mode === 'import' ? texts.importHelp : texts.exportHelp}</p>
    <textarea aria-label={texts.jsonLabel} value={value} onChange={event => { setValue(event.target.value); setError(''); }} readOnly={mode === 'export'} spellCheck={false} />
    {error && <div className="error" role="alert">{error}</div>}
    <footer><button type="button" onClick={onClose}>{texts.close}</button><button className="primary" type="button" onClick={mode === 'import' ? importFace : copy}>{mode === 'import' ? texts.import : copied ? texts.copied : texts.copy}</button></footer>
  </Panel>;
}
