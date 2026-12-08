import LocalizedText from "../../components/common/LocalizedText";
import { useCallback, useEffect, useState } from "react";
import { BookOpen, Plus, Search, Pencil, Trash2, X, ImagePlus, Star, FileText, Eye } from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";
import { Link } from "react-router-dom";
import RichTextEditor from "../../components/admin/RichTextEditor";
import { createEducationArticle, deleteEducationArticle, getAdminEducationArticles, updateEducationArticle } from "../../services/education.service";

const categories = [
  ["menstrual-health", "Menstrual Health"], ["pcos-hormonal-health", "PCOS & Hormonal Health"], ["pregnancy", "Pregnancy"], ["fertility", "Fertility"], ["postpartum-care", "Postpartum Care"], ["general-womens-health", "General Women's Health"],
];
const blank = { title: "", summary: "", content: "", titleUr: "", summaryUr: "", contentUr: "", category: "menstrual-health", readingTime: 5, status: "draft", isFeatured: false, tags: "" };
const unwrap = (r) => r.data?.articles || [];

export default function EducationManagement() {
  const [articles, setArticles] = useState([]);
  const [allArticles, setAllArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(blank);
  const [coverImage, setCoverImage] = useState(null);

  const loadArticles = useCallback(async () => {
    setLoading(true); setError("");
    try { const [r, all] = await Promise.all([getAdminEducationArticles({ page: 1, limit: 50, status, search }), getAdminEducationArticles({ page: 1, limit: 50 })]); setArticles(unwrap(r)); setAllArticles(unwrap(all)); }
    catch (e) { setError(e.response?.data?.message || "Unable to load articles."); }
    finally { setLoading(false); }
  }, [status, search]);
  useEffect(() => { const timer = setTimeout(loadArticles, 250); return () => clearTimeout(timer); }, [loadArticles]);

  const openCreate = () => { setEditingId(null); setForm(blank); setCoverImage(null); setEditorOpen(true); setNotice(""); };
  const openEdit = (article) => {
    setEditingId(article._id);
    setForm({ title: article.title || "", summary: article.summary || "", content: article.content || "", titleUr: article.titleUr || "", summaryUr: article.summaryUr || "", contentUr: article.contentUr || "", category: article.category, readingTime: article.readingTime || 5, status: article.status, isFeatured: Boolean(article.isFeatured), tags: (article.tags || []).join(", ") });
    setCoverImage(null); setEditorOpen(true); setNotice("");
  };
  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const save = async (event) => {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, String(value)));
    if (coverImage) data.append("coverImage", coverImage);
    try {
      if (editingId) await updateEducationArticle(editingId, data); else await createEducationArticle(data);
      setEditorOpen(false); setNotice(editingId ? "Article updated successfully." : "Article created successfully."); await loadArticles();
    } catch (e) { setError(e.response?.data?.message || "Could not save article. Please check the fields and try again."); }
    finally { setSaving(false); }
  };
  const remove = async (article) => {
    if (!window.confirm(`Delete “${article.title}”? This cannot be undone.`)) return;
    try { await deleteEducationArticle(article._id); setNotice("Article deleted."); await loadArticles(); }
    catch (e) { setError(e.response?.data?.message || "Unable to delete this article."); }
  };
  const changeStatus = async (article) => {
    const data = new FormData(); data.append("status", article.status === "published" ? "draft" : "published");
    try { await updateEducationArticle(article._id, data); setNotice(article.status === "published" ? "Article moved to drafts." : "Article published."); await loadArticles(); }
    catch (e) { setError(e.response?.data?.message || "Unable to update publication status."); }
  };

  return <AdminLayout title="Education Library" subtitle="Create and manage health education articles for Flora users.">
    <div className="space-y-5 pb-10">
      <div className="flex justify-end"><Link to="/admin/education/resources" className="rounded-xl border border-[#F0DCE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#A04D70] hover:bg-[#FFF4F7]"><LocalizedText text={"Manage guides, videos & learning resources →"} leading={""} trailing={""} /></Link></div>
      <div className="grid gap-3 sm:grid-cols-3"><Stat icon={BookOpen} label="Total articles" value={allArticles.length}/><Stat icon={Eye} label="Published" value={allArticles.filter((a) => a.status === "published").length}/><Stat icon={FileText} label="Drafts" value={allArticles.filter((a) => a.status === "draft").length}/></div>
      <div className="flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:flex-row sm:items-center"><div className="relative w-full sm:max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A78B97]"/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search articles..." className="w-full rounded-xl border border-[#F0DCE4] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#F18AAF]"/></div><div className="flex gap-2"><select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-[#F0DCE4] bg-white px-3 py-2 text-sm text-[#66535C]"><option value="all"><LocalizedText text={"All statuses"} leading={""} trailing={""} /></option><option value="published"><LocalizedText text={"Published"} leading={""} trailing={""} /></option><option value="draft"><LocalizedText text={"Drafts"} leading={""} trailing={""} /></option></select><button onClick={openCreate} className="inline-flex items-center gap-2 rounded-xl bg-[#F33B7D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#DE2D6D]"><Plus size={17}/> <LocalizedText text={"New article"} leading={""} trailing={""} /></button></div></div>
      {notice && <p className="rounded-xl bg-[#F0FAF4] px-4 py-3 text-sm text-[#287A4A]">{notice}</p>}{error && <p className="rounded-xl bg-[#FFF0F2] px-4 py-3 text-sm text-[#B42345]">{error}</p>}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"><div className="border-b border-[#F2E8EC] px-5 py-4"><h3 className="font-semibold text-[#30242A]"><LocalizedText text={"Articles"} leading={""} trailing={""} /></h3><p className="mt-1 text-xs text-[#96828B]"><LocalizedText text={"Only published articles are visible in the patient Education Library."} leading={""} trailing={""} /></p></div>
        {loading ? <div className="p-10 text-center text-sm text-[#9B8790]"><LocalizedText text={"Loading articles..."} leading={""} trailing={""} /></div> : articles.length === 0 ? <div className="p-12 text-center"><BookOpen className="mx-auto mb-3 h-10 w-10 text-[#E5A2B9]"/><p className="font-semibold text-[#493740]"><LocalizedText text={"No articles yet"} leading={""} trailing={""} /></p><p className="mt-1 text-sm text-[#96828B]"><LocalizedText text={"Create your first health education article."} leading={""} trailing={""} /></p><button onClick={openCreate} className="mt-4 rounded-xl bg-[#F33B7D] px-4 py-2 text-sm font-semibold text-white"><LocalizedText text={"Create article"} leading={""} trailing={""} /></button></div> : <div className="divide-y divide-[#F4EAF0]">{articles.map((a) => <div key={a._id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"><div className="h-16 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-[#FCE4EC]">{a.coverImage?.url ? <img src={a.coverImage.url} alt="" className="h-full w-full object-cover"/> : <div className="flex h-full items-center justify-center"><BookOpen className="text-[#E3A0B8]"/></div>}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h4 className="font-semibold text-[#35272E]">{a.title}</h4><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${a.status === "published" ? "bg-[#EAF8F0] text-[#27834D]" : "bg-[#FFF4E5] text-[#A66A16]"}`}>{a.status}</span>{a.isFeatured && <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] px-2 py-1 text-[10px] font-bold text-[#D93470]"><Star size={10}/> <LocalizedText text={"Featured"} leading={""} trailing={""} /></span>}</div><p className="mt-1 line-clamp-1 text-xs text-[#95818A]">{categories.find(([key]) => key === a.category)?.[1] || a.category} · {a.readingTime || 5} <LocalizedText text={"min read · Updated"} leading={""} trailing={" "} />{new Date(a.updatedAt).toLocaleDateString()}</p><p className="mt-1 line-clamp-1 text-xs text-[#81727A]">{a.summary}</p></div><div className="flex flex-wrap gap-2"><button onClick={() => changeStatus(a)} className="rounded-lg border border-[#F0DCE4] px-3 py-2 text-xs font-semibold text-[#A04D70] hover:bg-[#FFF4F7]">{a.status === "published" ? "Unpublish" : "Publish"}</button><button onClick={() => openEdit(a)} className="rounded-lg border border-[#F0DCE4] p-2 text-[#846B76] hover:bg-[#FFF4F7]" title="Edit"><Pencil size={15}/></button><button onClick={() => remove(a)} className="rounded-lg border border-[#F0DCE4] p-2 text-[#C34C68] hover:bg-[#FFF0F2]" title="Delete"><Trash2 size={15}/></button></div></div>)}</div>}
      </div>
    </div>
    {editorOpen && <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/40 p-3 py-6 sm:p-6"><div className="my-auto w-full max-w-3xl rounded-2xl bg-white shadow-2xl"><div className="flex items-center justify-between border-b border-[#F2E8EC] px-5 py-4"><div><h3 className="font-bold text-[#30242A]">{editingId ? "Edit article" : "Create article"}</h3><p className="mt-1 text-xs text-[#96828B]"><LocalizedText text={"Add clear, accurate information for Flora users."} leading={""} trailing={""} /></p></div><button onClick={() => setEditorOpen(false)} className="rounded-lg p-2 text-[#806D76] hover:bg-[#FFF0F5]"><X size={18}/></button></div>
      <form onSubmit={save} className="max-h-[78vh] space-y-4 overflow-y-auto p-5">
        <div className="grid gap-4 sm:grid-cols-2"><Field label="Article title *"><input required maxLength={180} value={form.title} onChange={(e) => setField("title", e.target.value)} className={inputClass}/></Field><Field label="Category *"><select value={form.category} onChange={(e) => setField("category", e.target.value)} className={inputClass}>{categories.map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></Field></div>
        <Field label="Short description *"><textarea required maxLength={500} rows={2} value={form.summary} onChange={(e) => setField("summary", e.target.value)} className={inputClass}/></Field>
        <Field label="Article content *"><RichTextEditor value={form.content} onChange={(value) => setField("content", value)} placeholder="Start writing your health article..."/></Field>
        <div className="rounded-xl border border-dashed border-[#E9C9D6] bg-[#FFFAFC] p-4"><label className="flex cursor-pointer items-center gap-3"><div className="rounded-xl bg-[#FCE4EC] p-3 text-[#D93470]"><ImagePlus size={20}/></div><div><p className="text-sm font-semibold text-[#493740]"><LocalizedText text={"Cover image"} leading={""} trailing={""} /></p><p className="text-xs text-[#96828B]"><LocalizedText text={"JPG, PNG or WEBP · up to 5 MB"} leading={""} trailing={""} /></p></div><input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => setCoverImage(e.target.files?.[0] || null)}/></label>{coverImage && <p className="mt-2 text-xs text-[#A04D70]"><LocalizedText text={"Selected:"} leading={""} trailing={" "} />{coverImage.name}</p>}{editingId && <p className="mt-2 text-xs text-[#96828B]"><LocalizedText text={"Leave empty to keep the existing cover image."} leading={""} trailing={""} /></p>}</div>
        <div className="grid gap-4 sm:grid-cols-2"><Field label="Reading time (minutes)"><input type="number" min="1" max="120" value={form.readingTime} onChange={(e) => setField("readingTime", e.target.value)} className={inputClass}/></Field><Field label="Tags (comma separated)"><input value={form.tags} onChange={(e) => setField("tags", e.target.value)} placeholder="periods, wellness, hormones" className={inputClass}/></Field></div>
        <div className="flex flex-wrap items-center gap-5"><label className="flex items-center gap-2 text-sm text-[#66535C]"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setField("isFeatured", e.target.checked)} className="accent-[#F33B7D]"/> <LocalizedText text={"Feature this article"} leading={""} trailing={""} /></label><Field label="Publication status"><select value={form.status} onChange={(e) => setField("status", e.target.value)} className={inputClass}><option value="draft"><LocalizedText text={"Save as draft"} leading={""} trailing={""} /></option><option value="published"><LocalizedText text={"Publish now"} leading={""} trailing={""} /></option></select></Field></div>
        <details className="rounded-xl border border-[#F0DCE4] p-4"><summary className="cursor-pointer text-sm font-semibold text-[#A04D70]"><LocalizedText text={"Urdu content (optional — localization preparation)"} leading={""} trailing={""} /></summary><div className="mt-4 space-y-3"><Field label="Urdu title"><input dir="rtl" value={form.titleUr} onChange={(e) => setField("titleUr", e.target.value)} className={inputClass}/></Field><Field label="Urdu summary"><textarea dir="rtl" rows={2} value={form.summaryUr} onChange={(e) => setField("summaryUr", e.target.value)} className={inputClass}/></Field><Field label="Urdu article content"><div dir="rtl"><RichTextEditor value={form.contentUr} onChange={(value) => setField("contentUr", value)} placeholder="اردو مضمون یہاں لکھیں..."/></div></Field></div></details>
        <div className="flex justify-end gap-2 border-t border-[#F2E8EC] pt-4"><button type="button" onClick={() => setEditorOpen(false)} className="rounded-xl border border-[#F0DCE4] px-4 py-2.5 text-sm font-semibold text-[#806D76]"><LocalizedText text={"Cancel"} leading={""} trailing={""} /></button><button disabled={saving} className="rounded-xl bg-[#F33B7D] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Saving..." : editingId ? "Save changes" : "Create article"}</button></div>
      </form></div></div>}
  </AdminLayout>;
}

const inputClass = "mt-1 w-full rounded-xl border border-[#EEDDE4] bg-white px-3 py-2.5 text-sm text-[#493740] outline-none focus:border-[#F18AAF] focus:ring-2 focus:ring-[#FCE4EB]";
function Field({ label, children }) { return <label className="block text-xs font-semibold text-[#725E68]">{label}{children}</label>; }
function Stat({ icon: Icon, label, value }) { return <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"><div className="rounded-xl bg-[#FFF0F5] p-3 text-[#D93470]"><Icon size={19}/></div><div><p className="text-xs text-[#96828B]">{label}</p><p className="mt-0.5 text-xl font-bold text-[#30242A]">{value}</p></div></div>; }
