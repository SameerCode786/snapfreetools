"use client";

import React, { useState } from "react";
import ToolLayout from "@/layouts/tool-layout";

import UploadState from "./components/UploadState.js";
import DrawPdfWorkspace from "./components/DrawPdfWorkspace.js";
import ProcessingState from "./components/ProcessingState.js";
import DrawPdfSuccess from "./components/DrawPdfSuccess.js";

import { parsePdfMetadata } from "./utils/drawPdfEngine.js";

import FAQSection from "@/features/student-hub/shared/components/FAQSection";
import DrawPdfEducationalContent from "./content/educationalContent.js";
import { DRAW_PDF_FAQS } from "./content/faqs.js";

export default function DrawPdfFeature({ faqs = DRAW_PDF_FAQS }) {
  // Main stage machine: 'upload' | 'workspace' | 'processing' | 'success'
  const [stage, setStage] = useState("upload");
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState(null);

  // Execution & Progress State
  const [progressStep, setProgressStep] = useState("Preparing document...");
  const [resultData, setResultData] = useState(null);

  // Handle uploaded File selection & initial parsing
  const handleFileSelect = async (rawFile) => {
    setFileError(null);

    try {
      const parsed = await parsePdfMetadata(rawFile);
      setFile({
        ...parsed,
        name: rawFile.name,
        size: rawFile.size,
        rawFile
      });
      setStage("workspace");
    } catch (err) {
      console.error("PDF Parsing Error:", err);
      if (err.code === "PASSWORD_PROTECTED" || (err.message && err.message.toLowerCase().includes("password"))) {
        setFileError("This PDF is password-protected. Please unlock it using our Unlock PDF tool first.");
      } else {
        setFileError("We couldn't process this PDF. It may be corrupted, encrypted, or use an unsupported structure.");
      }
    }
  };

  // Reset workspace & clean memory resources
  const handleReset = () => {
    if (resultData && resultData.downloadUrl) {
      try {
        URL.revokeObjectURL(resultData.downloadUrl);
      } catch (err) {}
    }
    setFile(null);
    setFileError(null);
    setResultData(null);
    setProgressStep("Preparing document...");
    setStage("upload");
  };

  // Handle Export Start
  const handleExportStart = (stepText = "Embedding vector annotations...") => {
    setProgressStep(stepText);
    setStage("processing");
  };

  // Handle Export Success
  const handleExportSuccess = (result) => {
    setResultData(result);
    setStage("success");
  };

  return (
    <ToolLayout
      title="Draw on PDF Online Free – Annotate PDF Pages"
      description="Draw freehand annotations, sketch diagrams, add highlights, lines, arrows, shapes, and text notes directly onto PDF pages in your browser. Private client-side processing without file uploads."
      currentSlug="draw-on-pdf"
      seoContent={<DrawPdfEducationalContent />}
    >
      <div className="space-y-12">
        {/* Hero Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Draw on PDF Online Free
          </h1>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto font-medium">
            Sketch freehand notes, highlight passages, add arrows, shapes, and text directly onto PDF pages inside your browser without uploading files.
          </p>
        </div>

        {/* Stage 1: Upload State */}
        {stage === "upload" && (
          <UploadState
            onFileSelected={handleFileSelect}
            error={fileError}
          />
        )}

        {/* Stage 2: Interactive Drawing Workspace */}
        {stage === "workspace" && file && (
          <DrawPdfWorkspace
            file={file}
            onResetFile={handleReset}
            onExportStart={handleExportStart}
            onExportSuccess={handleExportSuccess}
          />
        )}

        {/* Stage 3: Processing Progress State */}
        {stage === "processing" && (
          <ProcessingState stepText={progressStep} />
        )}

        {/* Stage 4: Export Success & Download State */}
        {stage === "success" && resultData && (
          <DrawPdfSuccess
            result={resultData}
            onReset={handleReset}
          />
        )}

        {/* FAQ Accordion Section */}
        <FAQSection faqs={faqs} />
      </div>
    </ToolLayout>
  );
}
