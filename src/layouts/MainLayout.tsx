import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { LeftSidebar } from "../components/LeftSidebar";
import { RightSidebar } from "../components/RightSidebar";
import { Toggle3DButton } from "../components/Toggle3DButton";
import { useGlobe3D } from "../contexts/Globe3DContext";
import { Menu, X, Printer, Download } from "lucide-react";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { showGlobe, toggleGlobe } = useGlobe3D();

  const isProjectsPage = location.pathname === "/projects";
  const isResumePage = location.pathname === "/resume";

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Mobile Menu Button - Hidden when printing */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="print:hidden fixed top-4 left-4 z-50 lg:hidden bg-green-600 p-3 rounded-xl text-white hover:bg-green-700 transition-all duration-200 shadow-xl border border-green-500"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile 3D Toggle Button - Hidden when printing */}
      {isProjectsPage && (
        <div className="print:hidden fixed top-4 right-4 z-50 lg:hidden">
          <Toggle3DButton
            showGlobe={showGlobe}
            onToggle={toggleGlobe}
            isMobile={true}
          />
        </div>
      )}

      {/* Resume Action Buttons - Mobile: top-right, Desktop: within content */}
      {isResumePage && (
        <>
          {/* Mobile Resume Buttons - Same line as hamburger */}
          <div className="print:hidden fixed top-4 right-4 z-50 lg:hidden flex items-center space-x-2">
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("ats-resume-pdf"))
              }
              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors shadow-lg"
              title="Download PDF"
            >
              <Download size={16} />
            </button>
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("ats-resume-docx"))
              }
              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors shadow-lg"
              title="Download DOCX"
            >
              <Download size={16} />
            </button>
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("ats-resume-print"))
              }
              className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded-lg transition-colors shadow-lg"
              title="Print Resume"
            >
              <Printer size={16} />
            </button>
          </div>

          {/* Desktop Resume Buttons - Within content area */}
          <div className="print:hidden hidden lg:flex fixed top-6 left-1/2 transform -translate-x-1/2 z-40 items-center space-x-3 bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-lg px-4 py-2">
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("ats-resume-pdf"))
              }
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors text-sm"
            >
              <Download size={16} />
              <span>PDF</span>
            </button>
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("ats-resume-docx"))
              }
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors text-sm"
            >
              <Download size={16} />
              <span>DOCX</span>
            </button>
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("ats-resume-print"))
              }
              className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded-lg transition-colors text-sm"
            >
              <Printer size={16} />
              <span>Print</span>
            </button>
          </div>
        </>
      )}

      {/* Mobile Overlay - Hidden when printing */}
      {isMobileMenuOpen && (
        <button
          className="print:hidden fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar - Hidden when printing */}
      <div
        className={`
        print:hidden
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 
        fixed
        w-80 md:w-72 sm:w-64
        bg-gradient-to-b from-green-800 to-green-900 
        h-screen 
        z-40 
        transition-transform duration-300 ease-in-out
        overflow-y-auto
      `}
      >
        <LeftSidebar onClose={() => setIsMobileMenuOpen(false)} />
      </div>

      {/* Main Content Area - Full width when printing */}
      <div className="flex-1 lg:ml-80 lg:mr-20 print:ml-0 print:mr-0">
        <main className="min-h-screen overflow-y-auto pt-16 lg:pt-0 print:pt-0">
          {children}
        </main>
      </div>

      {/* Right Sidebar - Hidden when printing */}
      <div className="print:hidden hidden lg:block fixed right-0 w-20 bg-gray-800 border-l border-gray-700 h-screen z-30">
        <RightSidebar />
      </div>

      {/* Mobile Bottom Navigation - Hidden when printing */}
      <div className="print:hidden lg:hidden fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 z-40">
        <RightSidebar isMobile />
      </div>

      {/* Print Styles - Remove headers/footers */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media print {
              @page {
                size: A4;
                margin: 0.5in;
                /* Remove all headers and footers */
                @top-left { content: none; }
                @top-center { content: none; }
                @top-right { content: none; }
                @bottom-left { content: none; }
                @bottom-center { content: none; }
                @bottom-right { content: none; }
              }
              
              /* Additional print optimizations */
              * {
                -webkit-print-color-adjust: exact !important;
                color-adjust: exact !important;
              }
              
              body {
                margin: 0;
                padding: 0;
              }
              
              /* Hide all potential header/footer content */
              header, footer, nav, .header, .footer, .navigation {
                display: none !important;
              }
            }
          `,
        }}
      />
    </div>
  );
};
