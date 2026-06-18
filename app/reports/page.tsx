"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  TrendingUp,
  FileSpreadsheet,
  Printer,
} from "lucide-react";

const reportTypes = [
  {
    id: "approvals",
    title: "تقرير الموافقات",
    titleEn: "Approvals Report",
    description: "تقرير شامل عن جميع طلبات الموافقة والتراخيص",
    icon: FileText,
    color: "bg-primary/10 text-primary",
  },
  {
    id: "entities",
    title: "تقرير الكيانات",
    titleEn: "Entities Report",
    description: "قائمة بجميع الصيدليات والمستشفيات والشركات المسجلة",
    icon: BarChart3,
    color: "bg-accent/10 text-accent",
  },
  {
    id: "recalls",
    title: "تقرير الاستدعاءات",
    titleEn: "Drug Recalls Report",
    description: "سجل استدعاءات الأدوية والإجراءات المتخذة",
    icon: PieChart,
    color: "bg-destructive/10 text-destructive",
  },
  {
    id: "audit",
    title: "تقرير المراجعة",
    titleEn: "Audit Trail Report",
    description: "سجل كامل لجميع العمليات والتغييرات في النظام",
    icon: TrendingUp,
    color: "bg-chart-4/20 text-chart-4",
  },
  {
    id: "staff",
    title: "تقرير الموظفين",
    titleEn: "Staff Report",
    description: "قائمة بجميع الموظفين وصلاحياتهم ونشاطهم",
    icon: FileSpreadsheet,
    color: "bg-chart-3/20 text-chart-3",
  },
];

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [generating, setGenerating] = useState<string | null>(null);

  const handleGenerateReport = async (reportId: string) => {
    setGenerating(reportId);
    // Simulate report generation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setGenerating(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">التقارير</h1>
            <p className="text-muted-foreground mt-1">
              إنشاء وتصدير التقارير المختلفة
            </p>
          </div>

          {/* Period Filter */}
          <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-1">
            {[
              { value: "week", label: "أسبوع" },
              { value: "month", label: "شهر" },
              { value: "quarter", label: "ربع سنة" },
              { value: "year", label: "سنة" },
            ].map((period) => (
              <button
                key={period.value}
                onClick={() => setSelectedPeriod(period.value)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedPeriod === period.value
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        {/* Report Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reportTypes.map((report) => (
            <Card
              key={report.id}
              className="hover:shadow-lg transition-shadow duration-200"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${report.color}`}
                  >
                    <report.icon className="w-6 h-6" />
                  </div>
                </div>
                <CardTitle className="mt-4 text-lg">{report.title}</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {report.titleEn}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {report.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>
                    الفترة:{" "}
                    {selectedPeriod === "week"
                      ? "آخر أسبوع"
                      : selectedPeriod === "month"
                        ? "آخر شهر"
                        : selectedPeriod === "quarter"
                          ? "آخر 3 أشهر"
                          : "آخر سنة"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleGenerateReport(report.id)}
                    disabled={generating === report.id}
                  >
                    {generating === report.id ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        جاري الإنشاء...
                      </span>
                    ) : (
                      <>
                        <Download className="w-4 h-4 ml-2" />
                        تصدير PDF
                      </>
                    )}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Printer className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">إحصائيات سريعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">156</p>
                <p className="text-sm text-muted-foreground">
                  تقرير تم إنشاؤه هذا الشهر
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-accent">89</p>
                <p className="text-sm text-muted-foreground">تقرير موافقات</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-chart-3">45</p>
                <p className="text-sm text-muted-foreground">تقرير كيانات</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-chart-4">22</p>
                <p className="text-sm text-muted-foreground">تقرير مراجعة</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
