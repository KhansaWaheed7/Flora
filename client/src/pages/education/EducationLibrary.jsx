import LocalizedText from "../../components/common/LocalizedText";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  PlayCircle,
  Layers,
  Bookmark,
  BookmarkCheck,
  Clock3,
  ArrowUpRight,
  Sparkles,
  ChevronDown,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  FileText,
  Lightbulb,
} from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getEducationArticles,
  getEducationResources,
} from "../../services/education.service";
import { useLanguage } from "../../context/LanguageContext";

const tabs = [
  ["all", "Explore all", Sparkles],
  ["guide", "Health guides", BookOpen],
  ["video", "Videos", PlayCircle],
  ["flashcard", "Flashcards", Layers],
  ["myth", "Myth vs Fact", Lightbulb],
  ["faq", "FAQs", HeartPulse],
  ["glossary", "Glossary", FileText],
  ["saved", "Saved", Bookmark],
];

const categories = [
  ["all", "All topics"],
  ["menstrual-health", "Menstrual Health"],
  ["pcos-hormonal-health", "PCOS & Hormonal Health"],
  ["pregnancy", "Pregnancy"],
  ["fertility", "Fertility"],
  ["postpartum-care", "Postpartum Care"],
  ["general-womens-health", "General Women's Health"],
];

const readSaved = () => {
  try {
    return JSON.parse(
      localStorage.getItem("flora-education-saved") || "[]"
    );
  } catch {
    return [];
  }
};

const getTitle = (r, ur) =>
  ur && r.titleUr ? r.titleUr : r.title;

const getSummary = (r, ur) =>
  ur && r.summaryUr ? r.summaryUr : r.summary;

const getContent = (r, ur) =>
  ur && r.contentUr ? r.contentUr : r.content;

export default function EducationLibrary() {
  const { language } = useLanguage();
  const ur = language === "ur";

  const [resources, setResources] = useState([]);
  const [articles, setArticles] = useState([]);
  const [active, setActive] = useState("all");
  const [category, setCategory] = useState("all");
  const [saved, setSaved] = useState(readSaved);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    let live = true;

    Promise.all([
      getEducationResources(),
      getEducationArticles({ page: 1, limit: 30 }),
    ])
      .then(([r, a]) => {
        if (live) {
          setResources(r.data?.resources || []);
          setArticles(a.data?.articles || []);
        }
      })
      .catch(() => {})
      .finally(() => live && setLoading(false));

    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "flora-education-saved",
      JSON.stringify(saved)
    );
  }, [saved]);

  const toggleSave = (id) =>
    setSaved((s) =>
      s.includes(id)
        ? s.filter((x) => x !== id)
        : [...s, id]
    );

  const filtered = useMemo(() => {
    let rows =
      active === "all"
        ? [
            ...resources.filter(
              (r) =>
                r.type !== "tip" &&
                (r.type === "guide" ||
                  r.type === "video" ||
                  r.isFeatured)
            ),
            ...articles.map((a) => ({
              ...a,
              type: "article",
            })),
          ]
        : active === "saved"
        ? resources
            .filter(
              (r) =>
                r.type !== "tip" &&
                saved.includes(r._id)
            )
            .concat(
              articles
                .filter((a) => saved.includes(a._id))
                .map((a) => ({
                  ...a,
                  type: "article",
                }))
            )
        : resources.filter(
            (r) => r.type === active && r.type !== "tip"
          );

    if (category !== "all") {
      rows = rows.filter(
        (r) => r.category === category
      );
    }

    return rows;
  }, [resources, articles, active, category, saved]);

  const markRead = (id) => {
    try {
      const list = JSON.parse(
        localStorage.getItem("flora-education-completed") || "[]"
      );

      if (!list.includes(id)) {
        localStorage.setItem(
          "flora-education-completed",
          JSON.stringify([...list, id])
        );
      }
    } catch {
      /* Ignore unavailable browser storage. */
    }
  };

  return (
    <DashboardLayout
      title={ur ? "صحت کی تعلیم" : "Flora Learn"}
      subtitle={
        ur
          ? "اپنی صحت کے بارے میں سیکھیں، دریافت کریں اور باخبر رہیں۔"
          : "A friendly space to learn, explore and feel confident about your health."
      }
    >
      <div className="w-full min-w-0 overflow-x-hidden">
        <div className="mx-auto w-full min-w-0 max-w-7xl space-y-6 px-4 pb-10 sm:space-y-7 sm:px-6 lg:px-8">

          {/* Filters */}
          <section className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-[#35272E]">
                <LocalizedText
                  text={"Explore learning"}
                  leading={""}
                  trailing={""}
                />
              </h3>

              <p className="mt-1 text-sm text-[#907E86]">
                <LocalizedText
                  text={"Choose the format that works best for you."}
                  leading={""}
                  trailing={" "}
                />
              </p>
            </div>

            <div className="w-full overflow-x-auto pb-2">
              <div className="flex w-max gap-2">
                {tabs.map(([id, label, Icon]) => (
                  <button
                    key={id}
                    onClick={() => setActive(id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                      active === id
                        ? "bg-[#E83F7B] text-white shadow-sm"
                        : "border border-[#F0DCE4] bg-white text-[#765F69] hover:border-[#E9A0B8]"
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full overflow-x-auto pb-1">
              <div className="flex w-max gap-2">
                {categories.map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setCategory(id)}
                    className={`whitespace-nowrap rounded-lg px-3 py-2 text-[11px] font-medium ${
                      category === id
                        ? "bg-[#FCE7EF] text-[#C63B70]"
                        : "bg-white text-[#907D86] ring-1 ring-[#F1E3E9]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Content */}
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-56 animate-pulse rounded-2xl bg-white ring-1 ring-[#F0DCE4]"
                />
              ))}
            </div>
          ) : active === "flashcard" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((r) => (
                <Flashcard
                  key={r._id}
                  item={r}
                  revealed={!!revealed[r._id]}
                  onReveal={() =>
                    setRevealed((v) => ({
                      ...v,
                      [r._id]: !v[r._id],
                    }))
                  }
                  onSave={() => toggleSave(r._id)}
                  saved={saved.includes(r._id)}
                  ur={ur}
                />
              ))}
            </div>
          ) : active === "myth" ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {filtered.map((r) => (
                <MythCard
                  key={r._id}
                  item={r}
                  revealed={!!revealed[r._id]}
                  onReveal={() =>
                    setRevealed((v) => ({
                      ...v,
                      [r._id]: !v[r._id],
                    }))
                  }
                  ur={ur}
                />
              ))}
            </div>
          ) : active === "faq" ? (
            <div className="space-y-3">
              {filtered.map((r) => (
                <details
                  key={r._id}
                  className="rounded-2xl bg-white p-4 ring-1 ring-[#F1E2E8] sm:p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-[#493740]">
                    <span className="break-words">
                      {getTitle(r, ur)}
                    </span>

                    <ChevronDown
                      size={18}
                      className="shrink-0 text-[#D64A7D]"
                    />
                  </summary>

                  <p className="mt-3 whitespace-pre-line break-words text-sm leading-7 text-[#786871]">
                    {getContent(r, ur) || getSummary(r, ur)}
                  </p>

                  <Reviewed item={r} />
                </details>
              ))}
            </div>
          ) : active === "glossary" ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((r) => (
                <button
                  key={r._id}
                  onClick={() => setSelected(r)}
                  className="rounded-2xl bg-white p-5 text-left ring-1 ring-[#F1E2E8] transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="text-xs font-bold uppercase tracking-wide text-[#D64A7D]">
                    <LocalizedText
                      text={"Health term"}
                      leading={""}
                      trailing={" "}
                    />
                  </span>

                  <h4 className="mt-2 break-words font-bold text-[#493740]">
                    {getTitle(r, ur)}
                  </h4>

                  <p className="mt-1 line-clamp-2 break-words text-sm text-[#8B7A82]">
                    {getSummary(r, ur)}
                  </p>
                </button>
              ))}
            </div>
          ) : active === "all" ? (
            <div className="space-y-8 sm:space-y-9">
              {["guide", "video", "myth", "faq", "glossary"].map(
                (type) => {
                  const rows = resources.filter(
                    (r) =>
                      r.type === type &&
                      (category === "all" ||
                        r.category === category)
                  );

                  if (!rows.length) return null;

                  const names = {
                    guide: [
                      "Featured health guides",
                      "In-depth, easy-to-follow learning",
                    ],
                    video: [
                      "Watch & learn",
                      "Short videos and visual explainers",
                    ],
                    myth: [
                      "Myth busters",
                      "Understand the facts behind common beliefs",
                    ],
                    faq: [
                      "Questions women commonly ask",
                      "Clear answers to everyday health questions",
                    ],
                    glossary: [
                      "Understand health terms",
                      "Simple explanations of important words",
                    ],
                  };

                  return (
                    <section
                      key={type}
                      className="space-y-3"
                    >
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-[#35272E]">
                            {names[type][0]}
                          </h3>

                          <p className="mt-1 text-sm text-[#907E86]">
                            {names[type][1]}
                          </p>
                        </div>

                        <button
                          onClick={() => setActive(type)}
                          className="shrink-0 text-xs font-bold text-[#D64A7D]"
                        >
                          <LocalizedText
                            text={"View all"}
                            leading={""}
                            trailing={" "}
                          />
                          <ArrowUpRight
                            size={13}
                            className="inline"
                          />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {rows.slice(0, 3).map((r) => (
                          <ResourceCard
                            key={r._id}
                            item={r}
                            ur={ur}
                            saved={saved.includes(r._id)}
                            onSave={() => toggleSave(r._id)}
                            onOpen={() => {
                              setSelected(r);
                              markRead(r._id);
                            }}
                          />
                        ))}
                      </div>
                    </section>
                  );
                }
              )}

              {articles.length > 0 && (
                <section className="space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#35272E]">
                      <LocalizedText
                        text={"Latest health articles"}
                        leading={""}
                        trailing={" "}
                      />
                    </h3>

                    <p className="mt-1 text-sm text-[#907E86]">
                      <LocalizedText
                        text={"Read detailed articles from the Flora team."}
                        leading={""}
                        trailing={" "}
                      />
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {articles.slice(0, 3).map((a) => (
                      <Link
                        key={a._id}
                        to={`/education/${a.slug}`}
                        className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#F1E2E8]"
                      >
                        {a.coverImage?.url ? (
                          <img
                            src={a.coverImage.url}
                            alt=""
                            className="h-36 w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-36 items-center justify-center bg-[#FCE7EF] text-[#D64A7D]">
                            <BookOpen size={30} />
                          </div>
                        )}

                        <div className="p-4 sm:p-5">
                          <h4 className="break-words font-bold text-[#3F3037]">
                            {a.title}
                          </h4>

                          <p className="mt-2 line-clamp-2 break-words text-sm text-[#897780]">
                            {a.summary}
                          </p>

                          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#D64A7D]">
                            <LocalizedText
                              text={"Read article"}
                              leading={""}
                              trailing={" "}
                            />
                            <ArrowUpRight size={14} />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((r) => (
                <ResourceCard
                  key={r._id}
                  item={r}
                  ur={ur}
                  saved={saved.includes(r._id)}
                  onSave={() => toggleSave(r._id)}
                  onOpen={() => {
                    setSelected(r);
                    markRead(r._id);
                  }}
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && active !== "all" && filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#EBCBD7] bg-white p-8 text-center sm:p-12">
              <GraduationCap className="mx-auto mb-3 h-10 w-10 text-[#E4A0B8]" />

              <h3 className="font-semibold text-[#493740]">
                <LocalizedText
                  text={"Nothing here just yet"}
                  leading={""}
                  trailing={""}
                />
              </h3>

              <p className="mt-1 text-sm text-[#96828B]">
                <LocalizedText
                  text={"Try another topic or check back soon for new learning resources."}
                  leading={""}
                  trailing={" "}
                />
              </p>
            </div>
          )}

          {/* Latest articles list */}
          {active === "all" && articles.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#35272E]">
                  <LocalizedText
                    text={"Latest articles"}
                    leading={""}
                    trailing={""}
                  />
                </h3>

                <span className="shrink-0 text-xs text-[#9B8790]">
                  {articles.length}{" "}
                  <LocalizedText
                    text={"articles"}
                    leading={""}
                    trailing={" "}
                  />
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {articles.slice(0, 6).map((a) => (
                  <div
                    key={a._id}
                    className="rounded-2xl bg-white p-4 ring-1 ring-[#F1E2E8] hover:shadow-md sm:p-5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#D64A7D]">
                      <BookOpen size={14} />

                      <LocalizedText
                        text={"ARTICLE"}
                        leading={""}
                        trailing={" "}
                      />

                      <span className="ml-auto flex items-center gap-1 text-[#9B8790]">
                        <Clock3 size={12} />
                        {a.readingTime || 5}{" "}
                        <LocalizedText
                          text={"min"}
                          leading={""}
                          trailing={" "}
                        />
                      </span>

                      <button
                        onClick={() => toggleSave(a._id)}
                        title="Save article"
                        className="ml-2 text-[#C43D70]"
                      >
                        {saved.includes(a._id) ? (
                          <BookmarkCheck size={16} />
                        ) : (
                          <Bookmark size={16} />
                        )}
                      </button>
                    </div>

                    <Link
                      to={`/education/${a.slug}`}
                      onClick={() => markRead(a._id)}
                      className="group block"
                    >
                      <h4 className="mt-3 break-words font-bold text-[#493740] group-hover:text-[#D64A7D]">
                        {a.title}
                      </h4>

                      <p className="mt-2 line-clamp-2 break-words text-sm leading-6 text-[#897780]">
                        {a.summary}
                      </p>

                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#D64A7D]">
                        <LocalizedText
                          text={"Read article"}
                          leading={""}
                          trailing={" "}
                        />
                        <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto overflow-x-hidden bg-[#24151D]/50 p-3 sm:p-4"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setSelected(null)
          }
        >
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#F3E8ED] p-4 sm:p-5">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D64A7D]">
                  {selected.type === "glossary"
                    ? "Health glossary"
                    : selected.type}
                </span>

                <h3 className="mt-1 break-words text-lg font-bold text-[#3E2D35] sm:text-xl">
                  {getTitle(selected, ur)}
                </h3>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="shrink-0 rounded-full bg-[#FFF1F5] px-3 py-1.5 text-sm text-[#B3446C]"
              >
                <LocalizedText
                  text={"Close"}
                  leading={""}
                  trailing={" "}
                />
              </button>
            </div>

            <div className="space-y-4 p-4 sm:p-6">
              {![
                "glossary",
                "myth",
                "faq",
                "flashcard",
              ].includes(selected.type) &&
                selected.coverImage?.url && (
                  <img
                    src={selected.coverImage.url}
                    alt=""
                    className="max-h-72 w-full rounded-2xl object-cover"
                  />
                )}

              {selected.type === "video" && selected.videoUrl && (
                <VideoFrame url={selected.videoUrl} />
              )}

              <p className="whitespace-pre-line break-words text-sm leading-7 text-[#75636C]">
                {getContent(selected, ur) || getSummary(selected, ur)}
              </p>

              {selected.type === "glossary" && selected.summary && (
                <p className="break-words text-sm leading-7 text-[#75636C]">
                  {getSummary(selected, ur)}
                </p>
              )}

              <Reviewed item={selected} />
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

function Reviewed({ item }) {
  if (!item.medicallyReviewed) return null;

  return (
    <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#EAF7EF] px-2.5 py-1 text-[10px] font-semibold text-[#39835B]">
      <CheckCircle2 size={12} />

      <LocalizedText
        text={"Medically reviewed"}
        leading={""}
        trailing={" "}
      />
    </span>
  );
}

function ResourceCard({
  item,
  ur,
  saved,
  onSave,
  onOpen,
}) {
  const title = getTitle(item, ur);
  const summary = getSummary(item, ur);

  const type =
    item.type === "article"
      ? "Article"
      : item.type === "video"
      ? "Video"
      : item.type === "guide"
      ? "Health guide"
      : item.type;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_3px_14px_rgba(77,36,52,0.04)] ring-1 ring-[#F1E2E8] transition hover:-translate-y-1 hover:shadow-lg">

      {/* Images only for other resource types */}
      {![
        "myth",
        "faq",
        "glossary",
        "flashcard",
        "tip",
      ].includes(item.type) && (
        <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-[#FCE4EC] to-[#EDF5EF]">
          {item.coverImage?.url || item.coverImage ? (
            <img
              src={item.coverImage.url || item.coverImage}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="rounded-2xl bg-white/70 p-4 text-[#D65B88]">
              {item.type === "video" ? (
                <PlayCircle size={36} />
              ) : (
                <BookOpen size={36} />
              )}
            </div>
          )}

          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-[#C43D70]">
            {type}
          </span>

          <button
            onClick={onSave}
            className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-[#C43D70]"
            title="Save for later"
          >
            {saved ? (
              <BookmarkCheck size={16} />
            ) : (
              <Bookmark size={16} />
            )}
          </button>
        </div>
      )}

      {/* Save button without image */}
      {[
        "myth",
        "faq",
        "glossary",
        "flashcard",
      ].includes(item.type) && (
        <div className="flex justify-end px-4 pt-4">
          <button
            onClick={onSave}
            className="rounded-full bg-[#FFF1F5] p-2 text-[#C43D70]"
            title="Save for later"
          >
            {saved ? (
              <BookmarkCheck size={16} />
            ) : (
              <Bookmark size={16} />
            )}
          </button>
        </div>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h4 className="break-words font-bold text-[#3F3037]">
          {title}
        </h4>

        <p className="mt-2 line-clamp-3 flex-1 break-words text-sm leading-6 text-[#897780]">
          {summary}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F5E9EE] pt-3">
          <Reviewed item={item} />

          <button
            onClick={onOpen}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#D64A7D]"
          >
            <LocalizedText
              text={"Explore"}
              leading={""}
              trailing={" "}
            />
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

function Flashcard({
  item,
  revealed,
  onReveal,
  onSave,
  saved,
  ur,
}) {
  return (
    <div className="flex min-h-64 flex-col rounded-2xl bg-gradient-to-br from-[#FFF3F7] to-[#F0F7F2] p-5 ring-1 ring-[#F1E2E8] sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C43D70]">
          <LocalizedText
            text={"Quick learning card"}
            leading={""}
            trailing={" "}
          />
        </span>

        <button
          onClick={onSave}
          className="shrink-0 text-[#C43D70]"
        >
          {saved ? (
            <BookmarkCheck size={18} />
          ) : (
            <Bookmark size={18} />
          )}
        </button>
      </div>

      <h3 className="mt-5 break-words text-lg font-bold text-[#46343D]">
        {getTitle(item, ur)}
      </h3>

      <p className="mt-3 flex-1 whitespace-pre-line break-words text-sm leading-6 text-[#806F77]">
        {revealed
          ? getContent(item, ur) || item.answer
          : getSummary(item, ur) ||
            "Tap below to reveal the explanation."}
      </p>

      <button
        onClick={onReveal}
        className="mt-5 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#C43D70] shadow-sm"
      >
        {revealed ? "Hide explanation" : "Reveal answer"}
      </button>
    </div>
  );
}

function MythCard({
  item,
  revealed,
  onReveal,
  ur,
}) {
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-[#F1E2E8] sm:p-6">
      <span className="rounded-full bg-[#FFF0F5] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#C43D70]">
        <LocalizedText
          text={"Myth or fact?"}
          leading={""}
          trailing={" "}
        />
      </span>

      <h3 className="mt-4 break-words text-lg font-bold text-[#46343D]">
        {item.question || getTitle(item, ur)}
      </h3>

      <p className="mt-2 text-sm text-[#95818A]">
        <LocalizedText
          text={"Think about it, then reveal the explanation."}
          leading={""}
          trailing={" "}
        />
      </p>

      {revealed && (
        <div className="mt-4 rounded-xl bg-[#F1F8F3] p-4">
          <p className="text-sm font-bold text-[#438568]">
            <LocalizedText
              text={"The explanation"}
              leading={""}
              trailing={""}
            />
          </p>

          <p className="mt-2 whitespace-pre-line break-words text-sm leading-6 text-[#63786B]">
            {item.answer || getContent(item, ur)}
          </p>
        </div>
      )}

      <button
        onClick={onReveal}
        className="mt-4 rounded-xl bg-[#FCE7EF] px-4 py-2.5 text-xs font-bold text-[#C43D70]"
      >
        {revealed ? "Hide explanation" : "Reveal fact"}
      </button>

      <Reviewed item={item} />
    </div>
  );
}

function VideoFrame({ url }) {
  let embed = url;

  try {
    const parsed = new URL(url);
    let videoId = "";

    if (parsed.hostname.includes("youtu.be")) {
      videoId =
        parsed.pathname.split("/").filter(Boolean)[0] || "";
    } else if (
      parsed.hostname.includes("youtube.com") ||
      parsed.hostname.includes("youtube-nocookie.com")
    ) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") || "";
      } else if (
        parsed.pathname.startsWith("/shorts/") ||
        parsed.pathname.startsWith("/live/") ||
        parsed.pathname.startsWith("/embed/")
      ) {
        videoId =
          parsed.pathname.split("/").filter(Boolean)[1] || "";
      }
    }

    if (videoId) {
      embed = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`;
    } else if (parsed.hostname.includes("vimeo.com")) {
      const videoIdVimeo =
        parsed.pathname.split("/").filter(Boolean).pop();

      if (videoIdVimeo) {
        embed = `https://player.vimeo.com/video/${videoIdVimeo}?autoplay=1&muted=1`;
      }
    }
  } catch {
    // Keep a supplied direct video URL unchanged if it is not a parseable URL.
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
      <iframe
        src={embed}
        title="Educational video"
        className="absolute inset-0 h-full w-full"
        allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}