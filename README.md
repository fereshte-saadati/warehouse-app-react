# 📦 Warehouse App (React)

یک اپلیکیشن مدیریت انبار ساده و مدرن که با **React** ساخته شده است. این پروژه شامل قابلیت‌هایی مثل ثبت‌نام و ورود، مدیریت محصولات، جستجو، صفحه‌بندی و پشتیبانی از عملیات CRUD می‌باشد.

---

## 🚀 ویژگی‌ها

- 🔑 **احراز هویت (Auth)**: ثبت‌نام و ورود با JWT Token و انتقال خودکار کاربران به صفحات مناسب.
- 📋 **مدیریت محصولات**: نمایش لیست محصولات همراه با موجودی، قیمت و شناسه.
- ➕ **عملیات CRUD**: افزودن، ویرایش و حذف محصولات با استفاده از **React Query Mutations**.
- 🔎 **جستجو (Search)**: جستجو در بین محصولات با Query Parameter.
- 📄 **صفحه‌بندی (Pagination)**: نمایش محصولات به صورت صفحه‌بندی‌شده.
- ⚡ **React Query**: مدیریت هوشمند کشینگ، refetching و state.

---

## 🛠️ تکنولوژی‌ها

- [React](https://reactjs.org/)
- [React Router](https://reactrouter.com/)
- [React Query](https://tanstack.com/query/latest)
- [Axios](https://axios-http.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Yup](https://github.com/jquense/yup)
- CSS (Flexbox, Grid, Variables, Animation)

---

## 📂 ساختار پروژه

```
├── src
│   ├── components   # اجزای قابل استفاده مجدد (فرم، جدول، مودال‌ها)
│   ├── context      # ProductContext برای مدیریت state سراسری
│   ├── hooks        # کوئری‌ها و mutation ها با React Query
│   ├── pages        # صفحات (Login, Register, Products)
│   ├── utils        # ابزارها (cookie helper, axios config)
│   └── App.jsx      # روتینگ اصلی
```

---

## ⚙️ نصب و راه‌اندازی

1. ریپوزیتوری را کلون کنید:

```bash
git clone https://github.com/fereshte-saadati/warehouse-app-react.git
cd warehouse-app-react
```

2. وابستگی‌ها را نصب کنید:

```bash
npm install
```

3. پروژه را اجرا کنید:

```bash
npm run dev
```

4. مطمئن شوید که **Backend API** در حال اجراست (آدرس پیش‌فرض: `http://localhost:3000`).

---

## 🔑 مدیریت احراز هویت

- بعد از لاگین موفق، Token در **cookie** ذخیره می‌شود.
- اگر کاربر وارد باشد، هنگام ورود به `/login` یا `/register` به صورت خودکار به `/products` هدایت می‌شود.
- صفحه محصولات بدون Token قابل دسترسی نیست.

---

## 📝 تغییرات (Commit History)

- `feat(auth): redirect authenticated users from login/register to products and protect products page`
- `feat(pagination): implement pagination for products list`
- `feat: implement search with query parameter in products api`
- `feat: implement product CRUD modals with react-query mutations`

(برای مشاهده لیست کامل: `git log --oneline`)

---

## 👩‍💻 توسعه‌دهنده

- [Fereshte Saadati](https://github.com/fereshte-saadati)

---

## 📌 نکات

- این پروژه بخشی از بوت‌کمپ **Botostart Frontend** است.
- هدف، تمرین مفاهیم React، مدیریت State، و ارتباط با API بود.
