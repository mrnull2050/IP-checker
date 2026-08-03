# IP Checker

ابزار ساده برای بررسی وضعیت اتصال (آنلاین/آفلاین) یک IP و پورت مشخص.

## اجرای محلی

```bash
npm install
npm start
```

سپس روی آدرس `http://localhost:4000` باز می‌شود.

## دیپلوی روی گیت‌هاب + Render (پیشنهادی، رایگان)

### مرحله ۱: آپلود روی گیت‌هاب

1. یک ریپوی جدید و خالی در گیت‌هاب بساز (بدون README) مثلاً به اسم `ip-checker`.
2. در پوشه پروژه:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/ip-checker.git
git push -u origin main
```

(به‌جای `USERNAME` نام کاربری خودت رو بذار)

### مرحله ۲: دیپلوی روی Render

1. وارد [render.com](https://render.com) شو و با اکانت گیت‌هاب لاگین کن.
2. روی **New +** بزن و **Web Service** رو انتخاب کن.
3. ریپوی `ip-checker` رو انتخاب کن.
4. تنظیمات به‌صورت خودکار از فایل `render.yaml` خونده می‌شه (Build: `npm install`، Start: `node server.js`). اگه نخوند، دستی وارد کن:
   - Build Command: `npm install`
   - Start Command: `node server.js`
5. پلن **Free** رو انتخاب کن و **Create Web Service** بزن.
6. بعد از چند دقیقه یه آدرس مثل `https://ip-checker-xxxx.onrender.com` بهت می‌ده که همون رو می‌تونی به مشتری‌ها بدی.

**نکته:** توی پلن رایگان Render، سرویس بعد از چند دقیقه بی‌فعالیتی می‌خوابه و اولین درخواست بعدش ۲۰-۳۰ ثانیه طول می‌کشه تا بیدار بشه. اگه این مشکل‌ساز بود، پلن پولی ارزون‌شون یا Railway رو امتحان کن.

## دیپلوی روی Railway (جایگزین)

1. وارد [railway.app](https://railway.app) شو و با گیت‌هاب لاگین کن.
2. **New Project → Deploy from GitHub repo** رو بزن و ریپو رو انتخاب کن.
3. Railway به‌صورت خودکار `package.json` رو شناسایی و اجرا می‌کنه.
4. از تب Settings یه دامنه عمومی (Public Domain) براش فعال کن.

## ساختار پروژه

```
ip-checker/
├── server.js        # بک‌اند Express که TCP کانکشن رو چک می‌کنه
├── package.json
├── render.yaml       # تنظیمات دیپلوی Render
└── public/
    └── index.html    # صفحه فرانت
```
