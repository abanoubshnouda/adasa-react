import { Link } from "react-router-dom";
import { useBlog } from "../lib/BlogContext";
import { IconChevronLeft } from "./icons";

export default function LegalPage({
  title,
  updated,
  icon,
  callout,
  sections,
  otherPage,
  note,
}) {
  const { siteInfo } = useBlog();

  return (
    <div className="bg-[#0a0a0a]">
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8">
            <Link
              to="/"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              الرئيسية
            </Link>
            <IconChevronLeft className="w-4 h-4 text-neutral-600 rotate-180" />
            <span className="text-orange-500 font-medium">{title}</span>
          </nav>

          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 backdrop-blur-sm rounded-2xl border border-orange-500/30 mb-6">
            <i className={`${icon} text-2xl text-orange-500`} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {title}
          </h1>
          <p className="text-neutral-400 text-lg">آخر تحديث: {updated}</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          className={`${callout.tone} rounded-2xl p-6 mb-12`}
        >
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <i className={`${callout.icon} text-xl`} />
            </div>
            <div>
              <h3 className="font-semibold mb-1">{callout.title}</h3>
              <p className="text-sm opacity-80">{callout.text}</p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          {sections.map((section, index) => (
            <section key={section.title} className="group">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-linear-to-br from-orange-500 to-yellow-500 text-white text-sm font-bold rounded-lg">
                  {index + 1}
                </span>
                {section.title}
              </h2>
              <div className="pr-11">
                {section.content && (
                  <p className="text-neutral-400 leading-relaxed">
                    {section.content}
                  </p>
                )}
                {section.itemsLabel && (
                  <p className="text-neutral-400 leading-relaxed mt-4 mb-3">
                    {section.itemsLabel}
                  </p>
                )}
                {section.items && (
                  <ul className="space-y-3">
                    {section.items.map((item) => (
                      <li
                        key={typeof item === "string" ? item : item.label}
                        className="flex items-start gap-3 text-neutral-400"
                      >
                        <i className="fa-solid fa-circle-check text-orange-500 flex-shrink-0 mt-1 text-sm" />
                        {typeof item === "string" ? (
                          <span>{item}</span>
                        ) : (
                          <span>
                            <strong className="text-white">
                              {item.label}:
                            </strong>{" "}
                            {item.desc}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <section className="group">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 bg-linear-to-br from-orange-500 to-yellow-500 text-white text-sm font-bold rounded-lg">
                {sections.length + 1}
              </span>
              تواصل معنا
            </h2>
            <div className="pr-11">
              <p className="text-neutral-400 leading-relaxed mb-4">
                إذا كان لديك أي أسئلة حول {title}، يرجى التواصل معنا:
              </p>
              <a
                href={`mailto:${siteInfo?.email ?? ""}`}
                className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-medium"
              >
                <i className="fa-solid fa-envelope" />
                {siteInfo?.email}
              </a>
            </div>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-[#262626]">
          <p className="text-neutral-500 text-sm text-center">
            {note}{" "}
            <Link
              to={otherPage.path}
              className="text-orange-500 hover:text-orange-400 font-medium"
            >
              {otherPage.name}
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
