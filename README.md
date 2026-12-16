# N4 Академи — Монгол хэлээр JLPT N4 сурах платформ

Монгол хэлээр япон хэл (JLPT N4) сурахад зориулсан, vanilla JS/HTML/CSS + Node.js сервертэй бүрэн платформ.

## Боломжууд

- **Зочин:** бүх нийтийн хичээл (үгийн сан, ханз, дүрэм, унших, сонсох), флаш карт, шалгалтууд. Явц хадгалагдахгүй.
- **Бүртгэлтэй хэрэглэгч:** хувийн картын багц/карт үүсгэх, засах, устгах; дуртай карт; SRS давталт; өдрийн зорилго; цуваа; шалгалтын түүх; статистик; самбар; профайл болон нууц үг солих.
- **Аюулгүй байдал:** scrypt нууц үгийн хэш, HttpOnly/SameSite/Secure session cookie, сервер талын эзэмшигчийн тусгаарлалт, ижил-origin CSRF шалгалт, CSP болон аюулгүй байдлын толгойнууд, static файлын allowlist, rate limit.
- **Өгөгдлийн сан:** `DATABASE_URL` байвал PostgreSQL (автоматаар `schema.js`-ийн хүснэгтүүдийг үүсгэнэ), байхгүй бол локал `data/n4-db.json`.
- **Контент:** `server/content/*` дотор кодоор тодорхойлогдсон 48 үг (6 хичээл), 30 ханз (5 хичээл), 12 дүрэм, 4 унших, 4 сонсох дасгал, 6 шалгалт (42 асуулт).

## Локалаар ажиллуулах

Шаардлага: Node.js 18+ (production-д Node 20/22 LTS).

```powershell
npm install
npm start
# http://localhost:3000
```

Анхны утгаараа `data/n4-db.json` ашиглана. Тест:

```powershell
npm test
```

### PostgreSQL-ээр локалаар турших

```powershell
$env:DATABASE_URL = "postgresql://postgres@127.0.0.1:5432/n4test"
$env:PGSSLMODE = "disable"   # локал серверт
npm test
```

Тест нь тогтмол `alice`/`bob` хэрэглэгчдийг үүсгэдэг тул дахин ажиллуулахын өмнө шинэ, хоосон тестийн сан үүсгэнэ үү. Схем нь эхний холболт дээр автоматаар үүснэ.

## Орчны хувьсагчид

| Хувьсагч | Тайлбар |
| --- | --- |
| `DATABASE_URL` | PostgreSQL холболтын мөр. Production-д заавал. Байхгүй бол локал JSON сан. |
| `NODE_ENV` | Production-д `production` (Secure cookie автоматаар асана). |
| `PORT` | Серверийн порт (анхны утга `3000`). Render үүнийг өгнө. |
| `PGSSLMODE` | Локал PostgreSQL-д `disable`. Үүлэн санд тавих шаардлагагүй (localhost бус бол SSL автоматаар). |
| `PG_POOL_MAX` | Холболтын pool-ийн дээд тоо (анхны утга `5`). |
| `N4_SECURE_COOKIE` | `1` бол Secure cookie-г албадана. |
| `N4_DATA_DIR` | Зөвхөн JSON сангийн хадгалах хавтас (тестэд хэрэглэнэ). |

`.env.example`-ийг харна уу. Сервер `.env` файлыг автоматаар уншихгүй — хувьсагчдыг ажиллуулах орчиндоо тохируулна.

## Production-д нийтлэх (Render + Neon)

Энэ репозиторид `render.yaml` бэлэн байгаа. Нийтлэхэд таны **Render** болон **Neon** (эсвэл Supabase) бүртгэл шаардлагатай; эдгээрийг би үүсгэж чадахгүй.

### 1. Үүлэн PostgreSQL (Neon — санал болгож буй)

1. https://neon.tech дээр бүртгүүлж, шинэ Project үүсгэнэ.
2. Connection string-ийг хуулна (жишээ: `postgresql://user:pass@ep-xxx.region.aws.neon.tech/neondb?sslmode=require`).
3. Neon-ийн үнэгүй сангийн өгөгдөл байнгын; compute нь идэвхгүй үед түр зогсож, дараагийн хүсэлтэд автоматаар сэргэдэг. Өгөгдөл устахгүй.
4. Хүснэгтүүдийг гараар үүсгэх шаардлагагүй — сервер анх холбогдоход `server/schema.js`-ийн SQL автоматаар гүйцнэ.

> Анхаар: Render-ийн өөрийн үнэгүй PostgreSQL 30 хоногийн дараа устдаг тул ашиглахгүй байхыг зөвлөж байна. Supabase ашиглах бол мөн л SSL-тэй connection string өгнө.

### 2. Render Web Service

1. https://render.com дээр GitHub-оор нэвтэрч, энэ репозиторийг холбоно.
2. **New + → Blueprint** сонгож, `render.yaml`-г илрүүлнэ (эсвэл **Web Service** гараар үүсгэнэ: Runtime Node, Build `npm install`, Start `npm start`, Health check `/api/health`).
3. Environment хувьсагчидд `DATABASE_URL`-д Neon-ийн connection string-ээ тавина. `NODE_ENV=production`, `NODE_VERSION=22` нь `render.yaml`-д бэлэн.
4. Deploy дарахад `https://<service-name>.onrender.com` хаягаар HTTPS-ээр нийтлэгдэнэ. `/api/health` нь `{"ok":true,"storage":"postgres",...}` буцаавал сан зөв холбогдсон.

**Үнэгүй vs байнгын онлайн:** Render-ийн үнэгүй web service 15 минут идэвхгүй байсны дараа унтарч, дараагийн хүсэлтэд ~1 минут сэргэдэг. Жинхэнэ тасралтгүй онлайн байлгахыг хүсвэл Render-ийн төлбөртэй instance (жишээ: Starter) ашиглана уу. Үнэгүй үед өгөгдөл Neon-д хадгалагдсан хэвээр байх бөгөөд эхний хүсэлт бага зэрэг удаан байна.

### Өөр платформ

`DATABASE_URL`, `NODE_ENV=production` орчны хувьсагчтай дурын Node.js 20/22 орчинд (Railway, Fly.io, VPS + Nginx HTTPS) `npm install && npm start`-ээр ажиллана. Сервер нь урд талын HTTPS проксины `X-Forwarded-Proto`/`X-Forwarded-Host` толгойг хүлээн авдаг.

## Бүтэц

```
index.html, css/, js/          Frontend SPA (hash routing, ES modules)
server.js                      Node HTTP сервер, API, static, security
server/content/                Статик сургалтын контент
server/schema.js               PostgreSQL DDL
server/pg-store.js             PostgreSQL backend (pg)
server/store.js                Локал JSON fallback
tests/api.test.js              API интеграцийн тест (99 шалгалт)
render.yaml                    Render Blueprint
legacy-nomiin-yertunts/        Хуучин төслийн архив (хөндөхгүй)
```
