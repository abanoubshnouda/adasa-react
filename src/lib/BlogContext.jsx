import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { fetchBlogData } from "./api";

const BlogContext = createContext(null);

const EMPTY_STATE = {
  status: "loading",
  posts: [],
  categories: [],
  siteInfo: null,
  error: null,
};

// العدّاد داخل ملف البيانات قديم، فنحسبه من المقالات نفسها
function withRealCounts(posts, categories) {
  const names = new Set(posts.map((post) => post.category));
  const counted = categories
    .filter((category) => names.has(category.name))
    .map((category) => ({
      ...category,
      count: posts.filter((post) => post.category === category.name).length,
    }));

  const missing = [...names]
    .filter((name) => !categories.some((category) => category.name === name))
    .map((name) => ({
      name,
      color: "orange",
      count: posts.filter((post) => post.category === name).length,
    }));

  return [...counted, ...missing];
}

export function BlogProvider({ children }) {
  const [state, setState] = useState(EMPTY_STATE);

  const load = useCallback(async () => {
    setState((current) => ({ ...current, status: "loading", error: null }));

    try {
      const data = await fetchBlogData();
      const posts = [...data.posts].sort(
        (a, b) => new Date(b.date) - new Date(a.date),
      );

      setState({
        status: "ready",
        posts,
        categories: withRealCounts(posts, data.categories ?? []),
        siteInfo: data.siteInfo ?? null,
        error: null,
      });
    } catch (error) {
      setState({ ...EMPTY_STATE, status: "error", error: error.message });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const value = useMemo(() => ({ ...state, reload: load }), [state, load]);

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
}

export function useBlog() {
  const context = useContext(BlogContext);

  if (!context) {
    throw new Error("useBlog يجب أن يُستخدم داخل <BlogProvider>");
  }

  return context;
}
