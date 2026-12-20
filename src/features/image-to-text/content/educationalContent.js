export const IMAGE_OCR_FAQS = [
  {
    question: "Does this image to text converter upload my image?",
    answer: "Image decoding and text recognition happen in your browser. The image and extracted text are not sent to an OCR server. English OCR data is served locally; selecting Spanish, French, German, Italian, or Portuguese may download that language model from the Tesseract project CDN.",
  },
  {
    question: "Which image formats and OCR languages are supported?",
    answer: "Upload JPG or JPEG, PNG, and WebP images. OCR languages currently include English, Spanish, French, German, Italian, and Portuguese. English data is bundled locally; the other language models may need an internet connection the first time they are used.",
  },
  {
    question: "Can OCR read handwriting or reproduce the original layout?",
    answer: "Recognition is designed for readable printed text and may make mistakes, especially with handwriting, blur, low resolution, unusual fonts, or complex layouts. The result is editable plain text, not an exact recreation of the image's formatting.",
  },
  {
    question: "Why did OCR return no text?",
    answer: "The image may be blank, low contrast, blurry, too small, or written in a language different from the selected OCR language. Try a clearer image, choose the matching language, or adjust grayscale, contrast, or rotation and retry.",
  },
];

export default function ImageToTextEducationalContent() {
  return (
    <div className="space-y-10 border-t border-slate-200 pt-8">
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">What is image OCR?</h2>
        <p className="max-w-4xl text-sm leading-7 text-slate-600">
          Image OCR (Optical Character Recognition) analyzes pixels in a picture or screenshot and recognizes visible characters as editable text. This browser-based image to text converter uses Tesseract.js and WebAssembly; results can contain recognition errors and should be reviewed.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">How to extract text from an image</h2>
        <ol className="list-inside list-decimal space-y-2 text-sm leading-6 text-slate-600">
          <li>Select or drop JPG, JPEG, PNG, or WebP images, or paste a screenshot.</li>
          <li>Choose the language that matches the printed text and optionally adjust rotation, grayscale, or contrast.</li>
          <li>Choose <strong className="font-semibold text-slate-800">Extract Text</strong>, review and edit the result, then copy or download it.</li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Supported formats and languages</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr><th className="px-4 py-3 font-semibold">Input</th><th className="px-4 py-3 font-semibold">Support</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr><td className="px-4 py-3">Image files</td><td className="px-4 py-3">JPG/JPEG, PNG, WebP</td></tr>
              <tr><td className="px-4 py-3">OCR languages</td><td className="px-4 py-3">English, Spanish, French, German, Italian, Portuguese</td></tr>
              <tr><td className="px-4 py-3">Batch processing</td><td className="px-4 py-3">Up to 5 images, within per-image and batch pixel limits</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">A reproducible OCR example</h2>
        <p className="max-w-4xl text-sm leading-7 text-slate-600">
          Choose <strong className="font-semibold text-slate-800">Try sample</strong> above to generate a high-contrast PNG in your browser containing “SNAPFREE OCR TEST” and “ORDER 4821.” Run English OCR and compare the editable result with those printed lines. Recognition can vary by browser and device, so the result remains editable.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Privacy, accuracy, and limits</h2>
        <p className="max-w-4xl text-sm leading-7 text-slate-600">
          Image pixels and extracted text are processed locally and are not submitted to an OCR service. The English model is bundled on this site; the other language models may be downloaded from the Tesseract project CDN. Therefore, the tool is not guaranteed to work fully offline. Image decoding and OCR also use browser memory, so file-size, pixel, and batch limits apply.
        </p>
        <p className="max-w-4xl text-sm leading-7 text-slate-600">
          Clear, high-contrast printed text usually gives more useful results than blurry, skewed, handwritten, or low-resolution images. Confidence, when returned by the OCR engine, is only an indicator and not a promise of correctness. OCR exports recognized text rather than the original image layout.
        </p>
        <p className="text-xs text-slate-500">Last reviewed: December 17, 2026.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Image to text converter FAQs</h2>
        <div className="space-y-4">
          {IMAGE_OCR_FAQS.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-semibold text-slate-900">{faq.question}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Technical references</h2>
        <ul className="list-inside list-disc space-y-1 text-sm text-slate-600">
          <li><a className="text-amber-700 underline" href="https://github.com/naptha/tesseract.js" target="_blank" rel="noreferrer">Tesseract.js documentation and API</a></li>
          <li><a className="text-amber-700 underline" href="https://github.com/naptha/tesseract.js/blob/master/docs/image-format.md" target="_blank" rel="noreferrer">Tesseract.js supported image formats</a></li>
          <li><a className="text-amber-700 underline" href="https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/read" target="_blank" rel="noreferrer">MDN: Clipboard read and browser requirements</a></li>
        </ul>
      </section>
    </div>
  );
}
