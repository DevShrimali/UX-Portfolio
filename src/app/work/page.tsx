import { Suspense } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WorkExplorer from "@/components/work/WorkExplorer";

export default function WorkPage() {
  return (
    <SmoothScroll>
      <Header />
      <main id="main-content" tabIndex={-1} className="bg-paper text-ink min-h-screen outline-none">
        <Suspense fallback={<div className="min-h-screen bg-paper" />}>
          <WorkExplorer />
        </Suspense>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
