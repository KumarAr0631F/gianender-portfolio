import { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import site from '../../../content/site.json';

// Set "siteUrl" in content/site.json. Until it starts with http, the code is a demo.
export default function QRCard({ compact = false, showDownload = true, downloadDesktopOnly = false }) {
  const box = useRef(null);
  const qr = useRef(null);
  const demo = !/^https?:\/\//.test(site.siteUrl);
  useEffect(() => {
    const navy = '#14213D';
    qr.current = new QRCodeStyling({
      type: 'svg', width: 600, height: 600, margin: 32, data: site.siteUrl, image: site.logo || undefined,
      qrOptions: { errorCorrectionLevel: 'H' }, backgroundOptions: { color: '#F7F3EA' },
      dotsOptions: { type: 'rounded', color: navy }, cornersSquareOptions: { type: 'extra-rounded', color: navy },
      cornersDotOptions: { type: 'dot', color: navy }, imageOptions: { margin: 6, imageSize: 0.3 },
    });
    box.current.replaceChildren();
    qr.current.append(box.current);
    box.current.querySelector('svg')?.setAttribute('viewBox', '0 0 600 600');
  }, []);
  return (
    <figure className={`mx-auto text-center ${compact ? 'max-w-[112px]' : 'max-w-xs'}`}>
      <div ref={box} role="img" aria-label="QR code for this website" className="overflow-hidden rounded-lg border-4 border-gold [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" />
      <figcaption className={compact ? 'mt-1 text-[10px] font-semibold' : 'mt-3 font-semibold'}>Scan to visit</figcaption>
      
      {showDownload && !import.meta.env.VITE_SINGLE && (
        <div className={`mt-3 flex justify-center gap-3 ${downloadDesktopOnly ? 'hidden md:flex' : ''}`}>
          {['png', 'svg'].map((ext) => <button key={ext} type="button" onClick={() => qr.current.download({ name: 'portfolio-qr', extension: ext })} className="rounded-md border border-ink/30 px-3 py-1.5 text-sm">Download {ext.toUpperCase()}</button>)}
        </div>
      )}
    </figure>
  );
}
