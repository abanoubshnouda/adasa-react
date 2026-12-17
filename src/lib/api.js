// كل ما يخصّ جلب البيانات من "الـ backend"
// البيانات عبارة عن ملف JSON ثابت نحاكي به استجابة الـ API
const DATA_URL = `${import.meta.env.BASE_URL}data/posts.json`;

export async function fetchBlogData() {
  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error(`تعذّر تحميل البيانات (رمز الخطأ: ${response.status})`);
  }

  const data = await response.json();

  if (!data || !Array.isArray(data.posts)) {
    throw new Error("صيغة البيانات غير صحيحة");
  }

  return data;
}
