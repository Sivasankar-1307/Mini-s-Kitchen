import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';

export async function generateInvoicePDF(elementId: string, filename: string): Promise<boolean> {
  try {
    const input = document.getElementById(elementId);
    if (!input) {
      console.error(`Element with id ${elementId} not found`);
      return false;
    }

    // Ensure all inner images (like company logo) are fully loaded before capturing
    const images = input.getElementsByTagName('img');
    const imagePromises = Array.from(images).map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
      });
    });
    await Promise.all(imagePromises);

    // Convert DOM element directly to high-resolution PNG using native browser SVG foreignObject
    // This completely eliminates html2canvas lab() / oklch() color parsing bugs
    const dataUrl = await toPng(input, {
      quality: 0.98,
      pixelRatio: 2,
      backgroundColor: '#ffffff',
      cacheBust: true,
      style: {
        margin: '0',
        transform: 'none',
        boxShadow: 'none',
        width: '794px',
        maxWidth: '794px',
      },
      filter: (node) => {
        // Filter out any action buttons if nested inside input
        if (node instanceof HTMLElement && node.classList.contains('no-pdf')) {
          return false;
        }
        return true;
      },
    });

    // Standard A4 dimensions in mm: 210 x 297
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgProps = pdf.getImageProperties(dataUrl);
    const pdfWidth = 210;
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);

    pdf.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
    return true;
  } catch (error) {
    console.error('Failed to generate PDF:', error);
    return false;
  }
}

export function printInvoice(): void {
  if (typeof window !== 'undefined') {
    window.print();
  }
}
