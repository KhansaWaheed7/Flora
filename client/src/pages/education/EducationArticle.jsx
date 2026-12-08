/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock3, CalendarDays } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getEducationArticle } from "../../services/education.service";
import { sanitizeArticleHtml } from "../../components/admin/RichTextEditor";
import { useLanguage } from "../../context/LanguageContext";

export default function EducationArticle() {
  const { identifier } = useParams();
  const { language, t } = useLanguage();
  const isUrdu = language === "ur";
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getEducationArticle(identifier)
      .then((r) => active && setArticle(r.data?.article || null))
      .catch((e) =>
        active && setError(e.response?.data?.message || "This article could not be found.")
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [identifier]);

  const articleTitle = isUrdu ? article?.titleUr || article?.title : article?.title;
  const articleSummary = isUrdu ? article?.summaryUr || article?.summary : article?.summary;
  const articleContent = isUrdu ? article?.contentUr || article?.content : article?.content;

  const localizedLabels = {
    "menstrual-health": t("education.menstrual"),
    "pcos-hormonal-health": t("education.pcos"),
    pregnancy: t("education.pregnancy"),
    fertility: t("education.fertility"),
    "postpartum-care": t("education.postpartum"),
    "general-womens-health": t("education.general"),
  };

  return (
    <DashboardLayout
      title={isUrdu ? "صحت سے متعلق آگاہی" : "Health Education"}
      subtitle={
        isUrdu
          ? "اپنی صحت کے بارے میں آسان معلومات حاصل کریں۔"
          : "Learn more about your health, one step at a time."
      }
    >
      <div className="flex w-full min-w-0 max-w-full flex-col overflow-x-hidden">
        <div className="mx-auto w-full min-w-0 max-w-4xl px-3 pb-12 sm:px-5 lg:px-6">
          <Link
            to="/education"
            className="mb-5 inline-flex max-w-full items-center gap-2 break-words text-sm font-semibold text-[#D93470] hover:text-[#B9275D]"
          >
            <ArrowLeft size={16} className="shrink-0" />
            <span className="break-words">
              {isUrdu ? "تعلیمی مواد پر واپس جائیں" : "Back to Education"}
            </span>
          </Link>

          {loading ? (
            <div className="h-96 w-full animate-pulse rounded-3xl bg-white" />
          ) : error || !article ? (
            <div className="w-full rounded-2xl bg-white p-6 text-center text-sm text-[#9B657B] sm:p-10">
              {error || "Article not found."}
            </div>
          ) : (
            <article className="w-full min-w-0 max-w-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#F1E2E8]">
              {article.coverImage?.url ? (
                <img
                  src={article.coverImage.url}
                  alt={articleTitle}
                  className="block max-h-[420px] w-full object-cover"
                />
              ) : (
                <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-[#FCE4EC] to-[#F6EAF4] sm:h-52">
                  <BookOpen className="h-14 w-14 text-[#E6A0B8] sm:h-16 sm:w-16" />
                </div>
              )}

              <div className="min-w-0 p-4 sm:p-6 md:p-10">
                <span className="inline-flex max-w-full break-words rounded-full bg-[#FFF0F5] px-3 py-1 text-xs font-bold text-[#D93470]">
                  {localizedLabels[article.category] ||
                    (isUrdu ? "خواتین کی صحت" : "Women's Health")}
                </span>

                <h1 className="mt-4 break-words text-lg font-bold leading-snug text-[#30242A] sm:text-2xl md:text-3xl">
                  {articleTitle}
                </h1>

                <p className="mt-4 break-words text-sm leading-7 text-[#75636C] sm:text-base">
                  {articleSummary}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#F3E7EC] pb-6 text-xs text-[#9A8790]">
                  <span className="flex items-center gap-1.5">
                    <Clock3 size={14} className="shrink-0" />
                    <span className="break-words">
                      {article.readingTime || 5} {isUrdu ? "منٹ مطالعہ" : "min read"}
                    </span>
                  </span>
                  {article.publishedAt && (
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} className="shrink-0" />
                      <span className="break-words">
                        {new Date(article.publishedAt).toLocaleDateString()}
                      </span>
                    </span>
                  )}
                  {article.author?.fullName && (
                    <span className="break-words">
                      {isUrdu ? "تحریر: " : "By "}
                      {article.author.fullName}
                    </span>
                  )}
                </div>

                <div className="mt-7 w-full min-w-0 max-w-full">
                  <div
                    className="prose prose-sm w-full max-w-none break-words text-[#51434A] leading-8 [&_*]:max-w-full [&_img]:h-auto [&_img]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_iframe]:max-w-full"
                    dangerouslySetInnerHTML={{
                      __html: sanitizeArticleHtml(articleContent || ""),
                    }}
                  />
                </div>

                {article.tags?.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-2 border-t border-[#F3E7EC] pt-5">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="max-w-full break-words rounded-full bg-[#FFF2F6] px-3 py-1 text-xs text-[#A35E79]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-8 break-words rounded-2xl bg-[#FFF5F8] p-4 text-xs leading-5 text-[#8A6676]">
                  <strong>{isUrdu ? "صحت سے متعلق نوٹ:" : "Health note:"}</strong>{" "}
                  {isUrdu
                    ? "یہ مضمون صرف معلوماتی مقاصد کے لیے ہے اور کسی مستند طبی ماہر کے مشورے، تشخیص یا علاج کا متبادل نہیں۔ صحت سے متعلق تشویش ہو تو اپنے ڈاکٹر سے رابطہ کریں۔"
                    : "This article is for educational purposes only and does not replace advice, diagnosis, or treatment from a qualified healthcare professional. If you have concerns about your health, consult your doctor."}
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}