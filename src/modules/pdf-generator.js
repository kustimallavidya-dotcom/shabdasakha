
// PDF Generator Module
// Assumes jsPDF and html2canvas are loaded globally via index.html

export const PDFGenerator = {
    generate: async (elementId, title) => {
        // Access globals
        const { jsPDF } = window.jspdf;
        const html2canvas = window.html2canvas;

        if (!jsPDF || !html2canvas) {
            alert('PDF लायब्ररी लोड झाली नाही. कृपया पेज रिलोड करा.');
            return;
        }

        const element = document.getElementById(elementId);
        if (!element) return;

        // Visual feedback
        const originalBtnText = document.activeElement ? document.activeElement.innerText : '';
        if (document.activeElement) document.activeElement.innerText = 'जनरेट होत आहे...';

        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                backgroundColor: '#ffffff',
                useCORS: true
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = pdfWidth;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pdfHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pdfHeight;
            }

            pdf.save(`${title || 'Document'}.pdf`);
            alert('PDF डाउनलोड झाले!');

        } catch (error) {
            console.error('PDF Generation Error:', error);
            alert('PDF तयार करण्यात त्रुटी आली: ' + error.message);
        } finally {
            if (document.activeElement) document.activeElement.innerText = originalBtnText;
        }
    }
};
