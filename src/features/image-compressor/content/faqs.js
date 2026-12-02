export const IMAGE_COMPRESSOR_FAQS = [
  {
    question: "How do I compress an image to 20KB, 50KB, 100KB, or 200KB online for free?",
    answer: "Upload your image to SnapFreeTools, click the 'Target File Size' dropdown in compression settings, and choose your required preset: 20KB, 50KB, 100KB, or 200KB. Our client-side bisection search automatically adjusts compression parameters, validates output bytes, and downsamples dimensions in browser memory to aim for outputs strictly at or below your target limit whenever technically achievable."
  },
  {
    question: "Will an image lose quality when compressed to 50KB or 20KB?",
    answer: "Compressing an image down to aggressive targets like 20KB or 50KB involves trade-offs. The compressor prioritizes perceptual clarity while reducing data density and scaling dimensions when necessary to aim for outputs strictly at or below your target threshold whenever technically achievable. Converting photographic images from PNG to WebP or JPG allows you to reach smaller KB limits with minimal visible artifacts."
  },
  {
    question: "What should I do if my image cannot reach the 20KB or 50KB target size?",
    answer: "If a high-resolution or detailed image exceeds your target limit, first convert the format from PNG to WebP or JPG, as PNG is lossless and inherently larger. Additionally, you can crop unnecessary borders or use our free Image Resizer (/image-resizer) to reduce pixel dimensions before compressing."
  },
  {
    question: "What is the difference between image dimensions (pixels), DPI, and file size (KB)?",
    answer: "Dimensions refer to the total pixel width and height (e.g., 1920x1080 px). DPI (dots per inch) is a print density measurement that does not affect digital screen file weight. File size (measured in kilobytes, KB) is the actual disk storage occupied by the image data, determined by pixel count, color information, and compression level."
  },
  {
    question: "Why does converting PNG to JPG or WebP reduce file size so significantly?",
    answer: "PNG is a lossless format designed for sharp graphics, meaning it preserves every pixel value and can produce large files for photographic content. JPG uses lossy compression to discard imperceptible color variations, while modern WebP uses advanced predictive encoding to achieve 25% to 35% smaller file sizes than JPG at comparable visual clarity."
  },
  {
    question: "Does converting PNG to WebP preserve transparent backgrounds?",
    answer: "Yes. Unlike standard JPG which fills transparent areas with a solid color (typically white), WebP fully supports 8-bit alpha transparency while offering significantly smaller file sizes than PNG."
  },
  {
    question: "Are my uploaded photos and documents private and secure?",
    answer: "Yes. SnapFreeTools performs all image compression and format conversion directly inside your web browser using HTML5 Canvas and WebAssembly. Your images, personal photos, and sensitive documents are never uploaded to any external server or saved in any database."
  },
  {
    question: "Can I batch compress multiple images to a specific target size at once?",
    answer: "Yes. You can upload multiple images simultaneously, apply a target size (such as 50KB or 100KB) across all files in the batch queue, and download them individually or as a single collection."
  },
  {
    question: "Which image formats are supported for compression and conversion?",
    answer: "Our tool accepts JPG, PNG, WebP, AVIF, GIF, and BMP formats for input. You can compress and export your files as JPG, PNG, WebP, or AVIF."
  },
  {
    question: "When should I use the Image Resizer instead of the Image Compressor?",
    answer: "Use the Image Compressor when an application portal specifies a file size limit (e.g., under 50KB or 100KB). Use the Image Resizer (/image-resizer) when a portal requires specific physical dimensions (such as 600x600 pixels or passport width-to-height ratios)."
  }
];
