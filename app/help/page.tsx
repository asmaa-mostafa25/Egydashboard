"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Book,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Shield,
  Users,
  Building2,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    category: "الموافقات",
    icon: FileText,
    questions: [
      {
        q: "كيف يمكنني الموافقة على طلب ترخيص؟",
        a: "انتقل إلى صفحة الموافقات، اختر الطلب المراد مراجعته، راجع المستندات المرفقة، ثم اضغط على زر الموافقة أو الرفض مع إضافة ملاحظاتك.",
      },
      {
        q: "ما هي المدة المتوقعة لمعالجة الطلب؟",
        a: "تختلف المدة حسب نوع الطلب. طلبات التسجيل تستغرق 3-5 أيام عمل، بينما طلبات التجديد تستغرق 1-2 يوم عمل.",
      },
      {
        q: "كيف يمكنني طلب معلومات إضافية من مقدم الطلب؟",
        a: "عند مراجعة الطلب، اضغط على 'طلب معلومات إضافية' وحدد المستندات أو المعلومات المطلوبة.",
      },
    ],
  },
  {
    category: "إدارة الكيانات",
    icon: Building2,
    questions: [
      {
        q: "كيف يمكنني إضافة صيدلية جديدة؟",
        a: "انتقل إلى صفحة الكيانات، اضغط على 'إضافة كيان جديد'، اختر نوع الكيان (صيدلية)، واملأ البيانات المطلوبة.",
      },
      {
        q: "كيف يمكنني تعليق ترخيص كيان؟",
        a: "من صفحة الكيانات، ابحث عن الكيان المطلوب، اضغط على القائمة المنسدلة واختر 'تعليق الترخيص' مع تحديد السبب.",
      },
    ],
  },
  {
    category: "استدعاء الأدوية",
    icon: AlertTriangle,
    questions: [
      {
        q: "كيف يمكنني إصدار استدعاء لدواء؟",
        a: "انتقل إلى صفحة استدعاء الأدوية، اضغط على 'استدعاء جديد'، حدد الدواء ومستوى الخطورة والسبب، ثم أرسل الإشعار.",
      },
      {
        q: "كيف يمكنني متابعة حالة الاستدعاء؟",
        a: "من صفحة استدعاء الأدوية، يمكنك رؤية نسبة الاستجابة لكل استدعاء والكيانات التي لم تستجب بعد.",
      },
    ],
  },
  {
    category: "إدارة الموظفين",
    icon: Users,
    questions: [
      {
        q: "كيف يمكنني إضافة موظف جديد؟",
        a: "انتقل إلى صفحة الموظفين، اضغط على 'إضافة موظف'، واملأ بيانات الموظف وحدد الدور والصلاحيات المناسبة.",
      },
      {
        q: "كيف يمكنني تعديل صلاحيات موظف؟",
        a: "من صفحة الموظفين، ابحث عن الموظف واضغط على 'تعديل'، ثم عدل الدور أو الصلاحيات حسب الحاجة.",
      },
    ],
  },
  {
    category: "الأمان",
    icon: Shield,
    questions: [
      {
        q: "كيف يمكنني تغيير كلمة المرور؟",
        a: "انتقل إلى صفحة الملف الشخصي، في قسم الأمان اضغط على 'تغيير كلمة المرور' وأدخل كلمة المرور الحالية والجديدة.",
      },
      {
        q: "ماذا أفعل إذا نسيت كلمة المرور؟",
        a: "في صفحة تسجيل الدخول، اضغط على 'نسيت كلمة المرور' وأدخل بريدك الإلكتروني لاستلام رابط إعادة التعيين.",
      },
    ],
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    "الموافقات"
  );
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const filteredFaqs = faqs
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            مركز المساعدة
          </h1>
          <p className="text-muted-foreground mt-1">
            ابحث عن إجابات لأسئلتك أو تواصل معنا
          </p>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="ابحث عن سؤال..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-12 py-6 text-lg"
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Book className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">دليل المستخدم</h3>
                  <p className="text-sm text-muted-foreground">
                    تعلم أساسيات النظام
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">الدردشة المباشرة</h3>
                  <p className="text-sm text-muted-foreground">
                    تحدث مع فريق الدعم
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-chart-3/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-chart-3" />
                </div>
                <div>
                  <h3 className="font-semibold">اتصل بنا</h3>
                  <p className="text-sm text-muted-foreground">16789</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-chart-4/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-chart-4" />
                </div>
                <div>
                  <h3 className="font-semibold">البريد الإلكتروني</h3>
                  <p className="text-sm text-muted-foreground">
                    support@eda.gov.eg
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQs */}
        <Card>
          <CardHeader>
            <CardTitle>الأسئلة الشائعة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredFaqs.map((category) => (
              <div
                key={category.category}
                className="border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedCategory(
                      expandedCategory === category.category
                        ? null
                        : category.category
                    )
                  }
                  className="w-full flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <category.icon className="w-5 h-5 text-primary" />
                    <span className="font-medium">{category.category}</span>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {category.questions.length} سؤال
                    </span>
                  </div>
                  {expandedCategory === category.category ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>

                <AnimatePresence>
                  {expandedCategory === category.category && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="divide-y divide-border">
                        {category.questions.map((item, idx) => (
                          <div key={idx} className="p-4">
                            <button
                              onClick={() =>
                                setExpandedQuestion(
                                  expandedQuestion === item.q ? null : item.q
                                )
                              }
                              className="w-full flex items-center justify-between text-right"
                            >
                              <span className="font-medium text-foreground">
                                {item.q}
                              </span>
                              {expandedQuestion === item.q ? (
                                <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0 mr-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 mr-4" />
                              )}
                            </button>
                            <AnimatePresence>
                              {expandedQuestion === item.q && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.15 }}
                                  className="overflow-hidden"
                                >
                                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                                    {item.a}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Contact Support */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-right">
                <h3 className="font-semibold text-lg">لم تجد ما تبحث عنه؟</h3>
                <p className="text-muted-foreground">
                  فريق الدعم الفني متاح على مدار الساعة لمساعدتك
                </p>
              </div>
              <Button className="gap-2">
                <ExternalLink className="w-4 h-4" />
                فتح تذكرة دعم
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
