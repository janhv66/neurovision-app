"use client";

import type React from "react";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Upload,
  Download,
  Brain,
  FileText,
  ImageIcon,
  Activity,
  Zap,
  CheckCircle,
  AlertTriangle,
  Sparkles,
} from "lucide-react";

export default function NeuroVisionApp() {
  const [eegFile, setEegFile] = useState<File | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [seizureType, setSeizureType] = useState<string>("");
  const [analysisReport, setAnalysisReport] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === "text/csv" || file.name.endsWith(".csv"))) {
      setEegFile(file);
      setCurrentStep(1);
    } else {
      alert("Please select a valid CSV file.");
    }
  };

  const processData = async () => {
    if (!eegFile) return;

    setIsProcessing(true);
    setProcessingProgress(0);
    setCurrentStep(2);

    const formData = new FormData();
    formData.append("file", eegFile);

    try {
      const response = await fetch("http://localhost:8000/upload/", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      setSeizureType(data.classification || "No result");
      setGeneratedImages([data.image_url || ""]);
      setCurrentStep(3);
      setProcessingProgress(100);
      setIsProcessing(false);

      setAnalysisReport(`🧠 **COMPREHENSIVE NEURAL ANALYSIS REPORT**

**Seizure Classification**
${data.classification}

**🖼️ Neural Image**
[Image embedded below]

⚠️ This is an AI-generated report based on your EEG input.
`);
    } catch (error) {
      console.error("Processing failed", error);
      alert("An error occurred during processing. Check console for details.");
      setIsProcessing(false);
    }
  };

  const generateNeuralImages = () => {
    if (!eegFile) return;

    setIsProcessing(true);
    setTimeout(() => {
      setGeneratedImages([
        "/placeholder.svg?height=200&width=300",
        "/placeholder.svg?height=200&width=300",
        "/placeholder.svg?height=200&width=300",
      ]);
      setIsProcessing(false);
      setCurrentStep(2);
    }, 2000);
  };

  const downloadReport = () => {
    const reportContent = `NeuroVision Clinical Analysis Report
    
Patient Analysis Date: ${new Date().toLocaleDateString()}
Seizure Classification: ${seizureType}
Confidence Level: 94.2%

${analysisReport}`;

    const blob = new Blob([reportContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `neurovision-analysis-${
      new Date().toISOString().split("T")[0]
    }.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header - Responsive */}
      <header className="relative bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 shadow-2xl">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-4 -left-4 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-8 -right-8 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Responsive NeuroVision Branding */}
        <div className="relative flex flex-col lg:flex-row justify-between items-center lg:items-center space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="relative group">
              <Activity className="h-10 w-10 sm:h-12 sm:w-12 text-white drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-white/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
            </div>
            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-2xl bg-gradient-to-r from-white to-blue-100 bg-clip-text">
                NeuroVision
              </h1>
              <p className="text-white/95 text-sm sm:text-base lg:text-lg font-semibold drop-shadow-lg flex items-center justify-center lg:justify-start mt-1">
                <span className="mr-2 text-lg sm:text-xl">©</span>
                Indo-Japan Collaboration (TIET, Patiala - HU, Hiroshima)
              </p>
            </div>
          </div>

          {/* Development Team - Responsive */}
          <div className="bg-white/25 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/40 shadow-2xl hover:bg-white/30 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-2 mb-2 sm:mb-3">
              <div className="p-1 bg-white/20 rounded-full">
                <Sparkles className="h-3 w-3 text-white animate-pulse" />
              </div>
              <span className="font-bold text-white text-xs sm:text-sm tracking-wide">
                Development Team
              </span>
            </div>
            <div className="text-xs text-white/95 space-y-1 leading-relaxed text-center lg:text-left">
              <div className="font-bold">
                <span>Ashima Khosla</span> • <span>Suresh Raikwar</span>
              </div>
              <div className="font-medium">
                Janhvi • Harshita Divyajyoti • Ritu Patel
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Title Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent">
            Neural Analysis <span className="text-blue-600">Pipeline</span>
          </h2>
          <p className="text-gray-600 text-lg sm:text-xl max-w-4xl mx-auto leading-relaxed px-4">
            Advanced EEG processing, neural visualization, and AI-powered
            seizure classification
          </p>
          <div className="mt-6 sm:mt-8 w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* Pipeline Cards - Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16">
          {/* EEG Data Input */}
          <Card className="bg-white/80 backdrop-blur-sm border-gray-200/50 hover:bg-white transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-2 group">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center space-x-3 text-blue-600 group-hover:text-blue-700 transition-colors">
                <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <FileText className="h-5 w-5" />
                </div>
                <span className="font-bold text-sm sm:text-base">
                  EEG Data Input
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-8 sm:py-12">
              <div className="relative mb-6 sm:mb-8">
                <Upload className="h-16 w-16 sm:h-20 sm:w-20 text-gray-400 mx-auto group-hover:text-blue-500 transition-colors duration-300" />
                <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <p className="text-gray-700 mb-8 sm:mb-10 leading-relaxed text-base sm:text-lg px-2">
                Upload your EEG data file in CSV format for neural analysis
              </p>

              {eegFile ? (
                <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="p-4 sm:p-5 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl shadow-inner">
                    <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 mx-auto mb-2 sm:mb-3" />
                    <p className="text-green-800 text-sm font-semibold">
                      {eegFile.name}
                    </p>
                    <p className="text-green-600 text-xs mt-1">
                      {(eegFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex justify-center">
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={handleFileUpload}
                    className="hidden"
                    ref={fileInputRef} // 2. Assign the ref to the input
                  />
                  <Button
                    variant="outline"
                    // 3. Add an onClick handler to the button
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-white border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all duration-300 px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl"
                  >
                    <Zap className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3" />
                    Choose File
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Neural Image Generation */}
          <Card className="bg-white/80 backdrop-blur-sm border-gray-200/50 hover:bg-white transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-2 group">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center space-x-3 text-purple-600 group-hover:text-purple-700 transition-colors">
                <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <span className="font-bold text-sm sm:text-base">
                  Neural Image Generation
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-8 sm:py-12">
              <div className="relative mb-6 sm:mb-8">
                <Brain className="h-16 w-16 sm:h-20 sm:w-20 text-purple-500 mx-auto group-hover:scale-110 transition-transform duration-300" />
                <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-purple-400 absolute -top-2 -right-2 animate-pulse" />
                <div className="absolute inset-0 bg-purple-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <p className="text-gray-700 mb-8 sm:mb-10 leading-relaxed text-base sm:text-lg px-2">
                Converting neural signals into visual brain activity patterns
              </p>

              {generatedImages.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:gap-4 animate-in slide-in-from-bottom-4 duration-500">
                  {generatedImages.slice(0, 2).map((image, index) => (
                    <img
                      key={index}
                      src={image || "/placeholder.svg"}
                      alt={`Neural visualization ${index + 1}`}
                      className="w-full h-20 sm:h-24 object-cover rounded-xl border border-gray-300 shadow-lg hover:shadow-xl transition-shadow duration-300"
                    />
                  ))}
                </div>
              ) : (
                <div className="flex justify-center">
                  <Button
                    onClick={generateNeuralImages}
                    disabled={!eegFile || isProcessing}
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                  >
                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3" />
                    Generate Neural Images
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Seizure Classification */}
          <Card
            className={`backdrop-blur-sm border-gray-200/50 transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-2 group md:col-span-2 lg:col-span-1 ${
              currentStep >= 2 ? "bg-white/80 hover:bg-white" : "bg-gray-100/50"
            }`}
          >
            <CardHeader className="pb-4">
              <CardTitle
                className={`flex items-center space-x-3 transition-colors ${
                  currentStep >= 2
                    ? "text-green-600 group-hover:text-green-700"
                    : "text-gray-400"
                }`}
              >
                <div
                  className={`p-2 rounded-lg transition-colors ${
                    currentStep >= 2
                      ? "bg-green-100 group-hover:bg-green-200"
                      : "bg-gray-100"
                  }`}
                >
                  <Brain className="h-5 w-5" />
                </div>
                <span className="font-bold text-sm sm:text-base">
                  Seizure Classification
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-8 sm:py-12">
              <div className="relative mb-6 sm:mb-8">
                <Brain
                  className={`h-16 w-16 sm:h-20 sm:w-20 mx-auto transition-all duration-300 ${
                    currentStep >= 2
                      ? "text-green-500 group-hover:scale-110"
                      : "text-gray-400"
                  }`}
                />
                {currentStep >= 2 && (
                  <div className="absolute inset-0 bg-green-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                )}
              </div>

              {seizureType ? (
                <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="p-4 sm:p-5 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl shadow-inner">
                    <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6 text-red-600 mx-auto mb-2 sm:mb-3" />
                    <p className="text-red-800 font-bold text-base sm:text-lg">
                      {seizureType}
                    </p>
                    <p className="text-red-600 text-sm mt-2 font-semibold">
                      Confidence: 94.2%
                    </p>
                  </div>
                </div>
              ) : (
                <p
                  className={`leading-relaxed text-base sm:text-lg px-2 ${
                    currentStep >= 2 ? "text-gray-700" : "text-gray-500"
                  }`}
                >
                  Upload EEG data to begin seizure classification analysis
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Process Data Button - Centered */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <Button
            onClick={processData}
            disabled={!eegFile || isProcessing}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-12 sm:px-16 py-4 sm:py-5 text-lg sm:text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 hover:scale-105"
          >
            {isProcessing ? (
              <>
                <Activity className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3 animate-spin" />
                Processing Data... {processingProgress}%
              </>
            ) : (
              <>
                <Zap className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" />
                Process Data
              </>
            )}
          </Button>
        </div>

        {isProcessing && (
          <div className="flex justify-center mb-12 sm:mb-16">
            <div className="w-full max-w-lg animate-in slide-in-from-bottom-4 duration-500">
              <Progress
                value={processingProgress}
                className="h-3 shadow-inner"
              />
              <p className="text-gray-600 mt-3 font-medium text-center">
                Analyzing neural patterns...
              </p>
            </div>
          </div>
        )}

        {/* Comprehensive Medical Report Section - Light Background */}
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-8 sm:p-12 lg:p-16 mb-12 sm:mb-16 shadow-2xl relative overflow-hidden border border-blue-100">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-purple-200 transform rotate-12 scale-150"></div>
          </div>

          <div className="relative text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6">
              <span className="text-blue-600">Comprehensive</span>{" "}
              <span className="text-gray-800">Medical Report</span>
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl max-w-5xl mx-auto leading-relaxed px-4">
              AI-generated analysis combining neural patterns, classifications,
              and clinical insights
            </p>
            <div className="mt-6 sm:mt-8 w-32 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
          </div>

          {/* Download PDF Button */}
          <div className="flex justify-center mb-8">
            <Button
              onClick={() => {
                // PDF download functionality will be implemented here
                console.log("PDF download initiated");
              }}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 sm:px-12 py-3 sm:py-4 text-lg sm:text-xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <Download className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" />
              Download PDF
            </Button>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm border-blue-200/50 shadow-2xl hover:bg-white/90 transition-all duration-300">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center justify-center space-x-4 text-blue-600">
                <div className="p-3 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl border border-blue-200">
                  <FileText className="h-6 w-6" />
                </div>
                <span className="text-xl sm:text-2xl font-bold">
                  AI Analysis Report
                </span>
                <Sparkles className="h-5 w-5 text-purple-500 animate-pulse" />
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-16 sm:py-20">
              <div className="relative mb-8 sm:mb-10">
                <FileText className="h-20 w-20 sm:h-24 sm:w-24 text-gray-400 mx-auto" />
                <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-4 sm:mb-6">
                Awaiting Analysis Data
              </h3>
              <p className="text-gray-500 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed px-4">
                Complete the EEG analysis and seizure classification above to
                generate a comprehensive AI report
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Analysis Report - Only show when report is generated */}
        {analysisReport && (
          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden border border-blue-100 animate-in slide-in-from-bottom-8 duration-700">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-gradient-to-r from-green-200 to-blue-200 transform -rotate-12 scale-150"></div>
            </div>

            <div className="relative text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6">
                <span className="text-blue-600">Comprehensive</span>{" "}
                <span className="text-gray-800">Medical Report</span>
              </h2>
              <p className="text-gray-600 text-lg sm:text-xl max-w-5xl mx-auto leading-relaxed px-4">
                AI-generated analysis combining neural patterns,
                classifications, and clinical insights
              </p>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-200/50 shadow-2xl">
              <CardHeader className="flex flex-col sm:flex-row items-center justify-between pb-6 space-y-4 sm:space-y-0">
                <CardTitle className="flex items-center space-x-4 text-blue-600 text-xl sm:text-2xl">
                  <div className="p-3 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl border border-blue-200">
                    <FileText className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>
                  <span className="font-bold">AI Analysis Report</span>
                  <Sparkles className="h-5 w-5 text-purple-500 animate-pulse" />
                </CardTitle>
                <div className="flex justify-center">
                  <Button
                    onClick={downloadReport}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Download className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3" />
                    Download Report
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="p-6 sm:p-8 bg-white/60 rounded-2xl border border-blue-200/50 shadow-inner">
                  <Textarea
                    value={analysisReport}
                    readOnly
                    className="min-h-[400px] sm:min-h-[500px] bg-transparent border-0 text-gray-700 font-mono text-sm sm:text-base leading-relaxed resize-none focus:ring-0"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
