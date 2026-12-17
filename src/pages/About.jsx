import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useBlog } from "../lib/BlogContext";

const STATS = [
  { value: "+2مليون", label: "قارئ شهرياً", icon: "fa-solid fa-users" },
  { value: "+500", label: "مقالة منشورة", icon: "fa-solid fa-newspaper" },
  { value: "+50", label: "كاتب خبير", icon: "fa-solid fa-pen-nib" },
  { value: "+15", label: "تصنيف", icon: "fa-solid fa-book-open" },
];

const VALUES = [
  {
    icon: "fa-solid fa-bullseye",
    title: "الجودة أولاً",
    description: "محتوى مدروس ومكتوب بخبرة",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: "fa-solid fa-bolt",
    title: "تركيز عملي",
    description: "أمثلة واقعية يمكنك تطبيقها اليوم",
    color: "from-orange-600 to-orange-400",
  },
  {
    icon: "fa-solid fa-handshake",
    title: "المجتمع",
    description: "تعلم مع آلاف المصورين",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: "fa-solid fa-arrows-rotate",
    title: "دائماً محدث",
    description: "أحدث الاتجاهات وأفضل الممارسات",
    color: "from-orange-600 to-orange-400",
  },
];

export default function About() {
  const { siteInfo, posts } = useBlog();

  const authors = useMemo(
    () => [...new Map(posts.map((post) => [post.author.name, post.author])).values()],
    [posts],
  );

  return (
    <div className="bg-[#0a0a0a]">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label inline-flex items-center gap-2 mb-6">
            من نحن
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            مهمتنا هي <span className="gradient-text">الإعلام والإلهام</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed mb-12">
            {siteInfo?.description} نحن شغوفون بمشاركة المعرفة ومساعدة المصورين
            على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {STATS.map((stat) => (
              <div key={stat.label} className="glass-card p-6">
                <i className={`${stat.icon} text-2xl text-orange-500 mb-2 block`} />
                <div className="text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-neutral-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#111111] border-y border-[#262626]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <span className="w-1.5 h-8 bg-linear-to-b from-orange-500 to-yellow-500 rounded-full" />
              قيمنا
              <span className="w-1.5 h-8 bg-linear-to-b from-yellow-500 to-orange-500 rounded-full" />
            </h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              المبادئ التي توجه كل ما نقوم بإنشائه
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />
                <div className="relative">
                  <i
                    className={`${value.icon} text-4xl text-orange-500 mb-4 block`}
                  />
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-neutral-400 text-sm">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label mb-4">فريقنا</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              تعرف على كتابنا
            </h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع
              المجتمع.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {authors.map((author) => (
              <div
                key={author.name}
                className="group bg-[#161616] rounded-2xl p-6 text-center border border-[#262626] hover:border-orange-500/30 transition-all duration-300"
              >
                <div className="relative inline-block mb-4">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    loading="lazy"
                    className="w-24 h-24 rounded-full object-cover ring-2 ring-[#262626]"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full border-2 border-[#161616] flex items-center justify-center">
                    <i className="fa-solid fa-camera text-white text-[10px]" />
                  </div>
                </div>
                <h3 className="font-bold text-white text-lg">{author.name}</h3>
                <p className="text-orange-500 text-sm font-medium mb-4">
                  {author.role}
                </p>
                <div className="flex justify-center gap-3">
                  <a
                    href={siteInfo?.social?.twitter ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`X - ${author.name}`}
                    className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center text-neutral-500 hover:text-white hover:border-orange-500/50 transition-colors"
                  >
                    <i className="fa-brands fa-x-twitter text-sm" />
                  </a>
                  <a
                    href={siteInfo?.social?.linkedin ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn - ${author.name}`}
                    className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center text-neutral-500 hover:text-white hover:border-orange-500/50 transition-colors"
                  >
                    <i className="fa-brands fa-linkedin-in text-sm" />
                  </a>
                  <a
                    href={siteInfo?.social?.youtube ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`YouTube - ${author.name}`}
                    className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center text-neutral-500 hover:text-white hover:border-orange-500/50 transition-colors"
                  >
                    <i className="fa-brands fa-youtube text-sm" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-linear-to-br from-orange-600 via-orange-500 to-yellow-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-white/20 rounded-full blur-[80px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            لديك أسئلة؟ دعنا نتحدث!
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة،
            أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`mailto:${siteInfo?.email ?? ""}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0a0a0a] text-white font-semibold rounded-xl hover:bg-neutral-900 transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fa-solid fa-envelope" />
              تواصل معنا
            </a>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white hover:text-[#0a0a0a] transition-all duration-300"
            >
              تصفح المقالات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
