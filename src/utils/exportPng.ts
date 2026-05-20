import { toPng, toSvg } from 'html-to-image';

export async function generateTattooMockup(
  templateId: string
): Promise<{ svg: string; pngUrl: string }> {
  // Find the actual rendered workspace canvas in the DOM
  const workspaceElement = document.getElementById('tattoo-workspace-canvas');
  if (!workspaceElement) throw new Error('Canvas element not found');

  // Find the inner container that holds the body silhouette + tattoo overlays
  const innerCanvas = workspaceElement.querySelector('.relative.w-full.aspect-\\[5\\/6\\]') as HTMLElement
    || workspaceElement.firstElementChild as HTMLElement
    || workspaceElement;

  // Get actual dimensions of the rendered element to preserve aspect ratio
  const rect = innerCanvas.getBoundingClientRect();
  const width = Math.round(rect.width);
  const height = Math.round(rect.height);

  // Generate PNG from the live DOM at 2x resolution for crispness
  const pngDataUrl = await toPng(innerCanvas, {
    width,
    height,
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: '#ffffff',
    style: {
      // Reset any transforms/animations that might interfere
      transform: 'none',
    },
    // Filter out the selection handles/UI elements (the corner buttons)
    filter: (node: HTMLElement) => {
      if (!node.classList) return true;
      // Skip selection indicators and resize handles
      const className = typeof node.className === 'string' ? node.className : '';
      if (className.includes('ring-2') && className.includes('ring-indigo')) {
        // Keep the tattoo, but we don't want the ring
      }
      // Filter out lucide-react SVG icons inside handle buttons (the rotate/scale/delete handles)
      if (
        className.includes('rounded-full') &&
        (className.includes('bg-indigo-600') || className.includes('bg-rose-600') || className.includes('bg-emerald-600')) &&
        className.includes('border-2')
      ) {
        return false;
      }
      // Filter out dashed selection borders
      if (className.includes('border-dashed') && className.includes('border-indigo-500')) {
        return false;
      }
      // Filter out the info badge overlay (pain level / placement name)
      if (className.includes('absolute') && className.includes('bg-black/75')) {
        return false;
      }
      return true;
    },
  });

  // Also generate an SVG snapshot
  let svgString = '';
  try {
    svgString = await toSvg(innerCanvas, {
      width,
      height,
      cacheBust: true,
      backgroundColor: '#ffffff',
      filter: (node: HTMLElement) => {
        if (!node.classList) return true;
        const className = typeof node.className === 'string' ? node.className : '';
        if (
          className.includes('rounded-full') &&
          (className.includes('bg-indigo-600') || className.includes('bg-rose-600') || className.includes('bg-emerald-600')) &&
          className.includes('border-2')
        ) {
          return false;
        }
        if (className.includes('border-dashed') && className.includes('border-indigo-500')) {
          return false;
        }
        if (className.includes('absolute') && className.includes('bg-black/75')) {
          return false;
        }
        return true;
      },
    });
  } catch (e) {
    console.warn('SVG generation failed, using PNG only', e);
    svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><image href="${pngDataUrl}" width="${width}" height="${height}"/></svg>`;
  }

  // Trigger automatic browser download of PNG
  try {
    const link = document.createElement('a');
    link.href = pngDataUrl;
    link.download = `inkpulse-tattoo-design-${templateId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.warn('Automatic download blocked');
  }

  return { svg: svgString, pngUrl: pngDataUrl };
}
