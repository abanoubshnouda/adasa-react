import { useCallback, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import PostRow from "../components/PostRow";
import {
  IconBlog,
  IconClose,
  IconGrid,
  IconList,
  IconReset,
  IconSearch,
  IconSmile,
} from "../components/icons";
import { useBlog } from "../lib/BlogContext";
import { POSTS_PER_PAGE } from "../lib/constants";

const ALL = "all";

function buildPages(current, total) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  if (current <= 3) return [1, 2, 3, 4, "...", total];
  if (current >= total - 2) {
    return [1, "...", total - 3, total - 2, total - 1, total];
  }

  return [1, "...", current - 1, current, current + 1, "...", total];
}

export default function Blog() {
  const { posts, categories } = useBlog();
  const [searchParams, setSearchParams] = useSearchParams();
  const resultsRef = useRef(null);

  const knownCategories = useMemo(
    () => categories.map((category) => category.name),
    [categories],
  );

  const query = searchParams.get("q") ?? "";
  const rawCategory = searchParams.get("category") ?? ALL;
  const category = knownCategories.includes(rawCategory) ? rawCategory : ALL;
  const view = searchParams.get("view") === "list" ? "list" : "grid";

  const updateParams = useCallback(
    (patch, { replace = false } = {}) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);

          Object.entries(patch).forEach(([key, value]) => {
            if (value === null || value === "" || value === ALL) {
              next.delete(key);
            } else {
              next.set(key, value);
            }
          });

          return next;
        },
        { replace },
      );
    },
    [setSearchParams],
  );

  const filteredPosts = useMemo(() => {
    const term = query.trim().toLowerCase();

    return posts.filter((post) => {
      const inCategory = category === ALL || post.category === category;
      const matchesTerm =
        !term ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term);

      return inCategory && matchesTerm;
    });
  }, [posts, category, query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE),
  );
  const page = Math.min(
    Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1),
    totalPages,
  );

  const visiblePosts = filteredPosts.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE,
  );

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goToPage = (nextPage) => {
    updateParams({ page: nextPage === 1 ? null : String(nextPage) });
    scrollToResults();
  };

  const chooseCategory = (name) => {
    updateParams({ category: name, page: null });
  };

  const changeView = (nextView) => {
    updateParams({ view: nextView === "grid" ? null : nextView }, { replace: true });
  };

  const resetFilters = () => {
    updateParams({ q: null, category: null, page: null });
  };

  useEffect(() => {
    if (searchParams.has("page") && page === 1) {
      updateParams({ page: null }, { replace: true });
    }
  }, [page, searchParams, updateParams]);

  const hasFilters = query.trim() !== "" || category !== ALL;
  const pages = buildPages(page, totalPages);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label inline-flex items-center gap-2 mb-6">
            <IconBlog className="w-4 h-4" />
            مدونتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            استكشف <span className="gradient-text">مقالاتنا</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </div>

      <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative w-full md:w-80">
              <input
                type="text"
                aria-label="ابحث في المقالات"
                placeholder="ابحث في المقالات..."
                value={query}
                onChange={(event) =>
                  updateParams(
                    { q: event.target.value, page: null },
                    { replace: true },
                  )
                }
                className="input-dark w-full px-5 py-3 pr-12"
              />
              <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => chooseCategory(ALL)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  category === ALL
                    ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
                    : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
                }`}
              >
                جميع المقالات
              </button>
              {categories.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => chooseCategory(item.name)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    category === item.name
                      ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
                      : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={resultsRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-[146px]"
      >
        <div className="mb-8 flex items-center justify-between">
          <p className="text-neutral-400">
            عرض <span className="font-bold text-white">{filteredPosts.length}</span>{" "}
            {filteredPosts.length === 1 ? "مقالة" : "مقالات"}
            {category !== ALL && (
              <span>
                {" "}
                في <span className="font-bold text-orange-500">{category}</span>
              </span>
            )}
          </p>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
              <button
                type="button"
                onClick={() => changeView("grid")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  view === "grid"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="عرض شبكي"
                aria-pressed={view === "grid"}
                aria-label="عرض شبكي"
              >
                <IconGrid className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => changeView("list")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  view === "list"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="عرض قائمة"
                aria-pressed={view === "list"}
                aria-label="عرض قائمة"
              >
                <IconList className="w-5 h-5" />
              </button>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm text-neutral-500 hover:text-orange-500 flex items-center gap-1 transition-colors"
              >
                <IconClose className="w-4 h-4" />
                مسح الفلاتر
              </button>
            )}
          </div>
        </div>

        {visiblePosts.length > 0 ? (
          <>
            {view === "grid" ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visiblePosts.map((post, index) => (
                  <PostCard key={post.id} post={post} index={index} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {visiblePosts.map((post, index) => (
                  <PostRow key={post.id} post={post} index={index} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <button
                  type="button"
                  onClick={() => goToPage(Math.max(page - 1, 1))}
                  disabled={page === 1}
                  aria-label="الصفحة السابقة"
                  className={`p-3 rounded-xl border transition-all duration-300 ${
                    page === 1
                      ? "bg-[#0a0a0a] border-[#262626] text-neutral-600 cursor-not-allowed"
                      : "bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a]"
                  }`}
                >
                  <svg
                    className="w-5 h-5 rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                <div className="flex items-center gap-1">
                  {pages.map((item, index) =>
                    item === "..." ? (
                      <span
                        key={`gap-${index}`}
                        className="px-3 py-2 text-neutral-500"
                      >
                        ...
                      </span>
                    ) : (
                      <button
                        key={item}
                        type="button"
                        onClick={() => goToPage(item)}
                        aria-label={`الصفحة ${item}`}
                        aria-current={page === item ? "page" : undefined}
                        className={`min-w-[44px] h-11 rounded-xl text-sm font-medium transition-all duration-300 ${
                          page === item
                            ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
                            : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"
                        }`}
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => goToPage(Math.min(page + 1, totalPages))}
                  disabled={page === totalPages}
                  aria-label="الصفحة التالية"
                  className={`p-3 rounded-xl border transition-all duration-300 ${
                    page === totalPages
                      ? "bg-[#0a0a0a] border-[#262626] text-neutral-600 cursor-not-allowed"
                      : "bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a]"
                  }`}
                >
                  <svg
                    className="w-5 h-5 rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <p className="text-center text-neutral-500 mt-4 text-sm">
                صفحة {page} من {totalPages}
              </p>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-[#161616] border border-[#262626] rounded-full flex items-center justify-center mx-auto mb-6">
              <IconSmile className="w-12 h-12 text-neutral-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              لا توجد مقالات
            </h3>
            <p className="text-neutral-400 mb-6">
              حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary inline-flex items-center gap-2"
            >
              <IconReset className="w-5 h-5" />
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
