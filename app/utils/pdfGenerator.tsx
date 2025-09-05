import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export const generatePDFFromSections = async (
  sectionIds: string[]
): Promise<jsPDF> => {
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // 🔹 Reusable function to temporarily set styles and store originals
  const storeAndApplyTransform = (
    selector: string,
    tempTransform: string,
    storage: { el: HTMLElement; transform: string }[]
  ) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      storage.push({
        el,
        transform: el.style.transform,
      });
      el.style.transform = tempTransform;
    });
  };

  // Arrays to store original styles
  const originalTitles: { el: HTMLElement; transform: string }[] = [];
  const originalDetails: { el: HTMLElement; transform: string }[] = [];

  // 🔹 Apply temporary styles
  storeAndApplyTransform(".title", "translateY(-6px)", originalTitles);
  storeAndApplyTransform(".deta", "translateY(-3px)", originalDetails);

  // 🔹 Loop through each section and generate PDF pages
  for (let i = 0; i < sectionIds.length; i++) {
    const section = document.getElementById(sectionIds[i]);
    if (!section) continue;

    const canvas = await html2canvas(section, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/jpeg", 1);

    if (i > 0) pdf.addPage();

    const scaledHeight = (canvas.height * pageWidth) / canvas.width;

    if (scaledHeight > pageHeight) {
      pdf.addImage(
        imgData,
        "JPEG",
        0,
        0,
        pageWidth,
        pageHeight,
        undefined,
        "MEDIUM"
      );
    } else {
      pdf.addImage(
        imgData,
        "JPEG",
        0,
        0,
        pageWidth,
        scaledHeight,
        undefined,
        "MEDIUM"
      );
    }
  }

  // ✅ Restore all original styles after PDF generation
  const restoreOriginalStyles = (
    storage: { el: HTMLElement; transform: string }[]
  ) => {
    storage.forEach(({ el, transform }) => {
      el.style.transform = transform;
    });
  };

  // 🔹 Restore both at once
  restoreOriginalStyles(originalTitles);
  restoreOriginalStyles(originalDetails);

  return pdf;
};
