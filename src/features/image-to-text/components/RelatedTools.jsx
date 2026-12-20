import Link from "next/link";
import { FileText, Image, Scaling, ScanText, FileType } from "lucide-react";

const RELATED_TOOLS = [
  { title: "Image Compressor", href: "/image-compressor", description: "Reduce image file size before sharing.", Icon: Image },
  { title: "Image Resizer", href: "/image-resizer", description: "Resize images to custom dimensions.", Icon: Scaling },
  { title: "PDF to Word", href: "/pdf-to-word", description: "Convert a PDF or scanned PDF to editable DOCX.", Icon: FileType },
  { title: "PDF to Text", href: "/pdf-to-text", description: "Extract selectable or OCR text from PDFs.", Icon: FileText },
  { title: "Word Counter", href: "/word-counter", description: "Count and analyze the text you extracted.", Icon: ScanText },
];

export default function RelatedTools() {
  return (
    <section aria-labelledby="related-tools-heading" className="space-y-4 border-t border-slate-200 pt-8">
      <h2 id="related-tools-heading" className="text-lg font-bold text-slate-900">Continue with a related tool</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {RELATED_TOOLS.map(({ title, href, description, Icon }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-amber-300 hover:bg-amber-50/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >
            <Icon aria-hidden="true" size={18} className="text-orange-600" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">{description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
