import Header from "./components/Header";
import KPISection from "./components/KPISection";
import AISummary from "./components/AISummary";
import InsightsSection from "./components/InsightsSection";
import TopIssues from "./components/TopIssues";
import AlertCenter from "./components/AlertCenter";
import ReviewExplorer from "./components/ReviewExplorer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <Header />

        <KPISection />

        <AISummary />

        <InsightsSection />

        <TopIssues />

        <AlertCenter />

        <ReviewExplorer />
      </div>
    </div>
  );
}
