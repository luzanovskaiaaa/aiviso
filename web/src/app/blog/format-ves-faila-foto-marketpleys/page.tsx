import type { Metadata } from "next";
import Link from "next/link";

const SLUG = "format-ves-faila-foto-marketpleys";
const TITLE = "Формат и вес фото для WB и Ozon: JPEG, WebP, sRGB и сжатие";

export const metadata: Metadata = {
  title: "Формат и вес фото для WB и Ozon: JPEG, sRGB — Aiviso",
  description: "Какой формат и вес файла выбрать для карточки на Wildberries и Ozon: JPEG или PNG, цветовой профиль, сжатие без потери чёткости. Чек-лист из 13 пунктов.",
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: "JPEG или PNG, sRGB, вес до 2 МБ и сжатие без мыла: что проверить перед загрузкой фото на маркетплейс.",
    url: `/blog/${SLUG}`,
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "формат фото для wildberries",
    "вес фото для ozon",
    "jpeg или png для маркетплейса",
    "сжатие фото товара",
    "srgb для карточки товара",
    "фото не загружается на wildberries",
    "размер файла фото ozon",
    "webp для маркетплейса",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: "Формат, вес, цветовой профиль и сжатие фото товара для Wildberries и Ozon: что выбрать и как проверить перед загрузкой.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: `https://aiviso.ru/blog/${SLUG}`,
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Формат и вес фото", item: `https://aiviso.ru/blog/${SLUG}` },
  ],
};

const styles = {
  h2: { fontSize: 24, fontWeight: 700, margin: "40px 0 12px", lineHeight: 1.3 } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 600, margin: "24px 0 10px" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
};

export default function FormatVesFailaFoto() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 80px", fontFamily: "system-ui, -apple-system, sans-serif", color: "#1f2937", lineHeight: 1.75, fontSize: 16 }}>
        <nav aria-label="Хлебные крошки" style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Главная</Link>
          {" → "}
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Блог</Link>
          {" → "}
          <span style={{ color: "#1f2937" }}>Формат и вес фото</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Формат и вес фото для Wildberries и Ozon: что выбрать и как не потерять чёткость
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 30 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Снимок может быть идеальным по свету и композиции, но после загрузки превратиться в мыло с
          серыми цветами: площадка пережала файл, а профиль цвета потерялся по дороге. Разбираем,
          какой формат, вес и профиль выбирать, чтобы карточка выглядела так же, как у вас на экране.
        </p>

        <h2 style={styles.h2}>Что происходит с файлом после загрузки</h2>
        <p style={styles.p}>
          Обе площадки не показывают покупателю ваш оригинал. Файл ресайзится под несколько размеров
          (лента, карточка, зум), конвертируется и пережимается. Чем хуже исходник, тем заметнее
          потери: артефакты JPEG после второго сжатия, ступеньки на кромке товара, полосы на градиентах.
        </p>
        <p style={styles.p}>
          Ваша задача — отдать площадке файл, который выдержит ещё одну пережатку. Это значит:
          достаточное разрешение, умеренное, но не агрессивное сжатие, правильный цветовой профиль
          и ни одного лишнего слоя метаданных.
        </p>
        <p style={styles.p}>
          Точные лимиты (максимальный вес, минимальная сторона, допустимые форматы) площадки иногда
          меняют. Сверяйтесь с правилами в кабинете продавца перед крупной загрузкой. Ниже — рабочие
          значения, с которыми карточки проходят модерацию и хорошо выглядят.
        </p>

        <h2 style={styles.h2}>Формат: JPEG, PNG или WebP</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Формат</th>
              <th style={styles.th}>Когда брать</th>
              <th style={styles.th}>Риски</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.tdAccent}><strong>JPEG</strong></td>
              <td style={styles.tdAccent}>Основной выбор для фото товара, главного кадра и lifestyle</td>
              <td style={styles.tdAccent}>Артефакты при качестве ниже 80%</td>
            </tr>
            <tr>
              <td style={styles.td}>PNG</td>
              <td style={styles.td}>Инфографика с мелким текстом и плоскими плашками</td>
              <td style={styles.td}>Вес в 3–6 раз больше JPEG, файл может не пройти по лимиту</td>
            </tr>
            <tr>
              <td style={styles.td}>WebP</td>
              <td style={styles.td}>Только если площадка явно принимает его в кабинете</td>
              <td style={styles.td}>Часть загрузчиков и фидов его отклоняет</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Практичное правило: фото товара и сцены — JPEG, качество 85–92. Инфографику с текстом
          тоже лучше отдавать JPEG качества 90+, а PNG оставлять на случай, когда JPEG рисует
          «комарики» вокруг букв и файл при этом укладывается в лимит.
        </p>

        <h2 style={styles.h2}>Разрешение и вес: рабочие значения</h2>
        <p style={styles.p}>
          Для обеих площадок мы используем вертикаль 3:4 и размер 900 × 1200 как минимум.
          Подробнее про размеры — в{" "}
          <Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>чек-листе по размерам фото</Link>.
          Если есть возможность, загружайте 1200 × 1600: зум в карточке получается чётче, а после
          ресайза площадкой кромка остаётся ровной.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Разрешение:</strong> 900 × 1200 — минимум, 1200 × 1600 — комфортно.</li>
          <li style={styles.li}><strong>Вес одного файла:</strong> 300 КБ – 1,5 МБ для JPEG 1200 × 1600. Меньше 200 КБ — почти всегда пересжато, больше 3 МБ — незачем.</li>
          <li style={styles.li}><strong>Сторона не должна быть нечётной после кропа:</strong> некоторые пайплайны округляют и добавляют полосу в 1 px.</li>
          <li style={styles.li}><strong>Не увеличивайте маленький исходник:</strong> апскейл 600 × 800 до 1200 × 1600 размывает текстуру ткани и не добавляет деталей.</li>
        </ul>

        <h3 style={styles.h3}>Расчёт на примере</h3>
        <p style={styles.p}>
          Селлер загружает 8 кадров на карточку, по 4,5 МБ каждый (JPEG качества 100 с телефона). Итого
          36 МБ на артикул. Загрузка 40 карточек по мобильному интернету — около часа ожидания и
          несколько обрывов с повтором. После экспорта в JPEG 90 вес кадра падает до 0,9–1,2 МБ,
          визуально разницу на экране телефона увидеть нельзя. Те же 40 карточек грузятся примерно в
          четыре раза быстрее, а процент отклонённых файлов по лимиту веса падает до нуля.
        </p>

        <h2 style={styles.h2}>Цветовой профиль: почему цвета «выцветают»</h2>
        <p style={styles.p}>
          Самая частая скрытая проблема — файл в Display P3 или Adobe RGB. Браузеры покупателей
          обрабатывают такие профили по-разному, а если площадка срезает метаданные, профиль
          теряется, и насыщенный красный становится тусклым. Покупатель получает «не тот цвет»,
          а вы — возврат (о причинах таких возвратов — в материале про{" "}
          <Link href="/blog/cvet-tovara-na-foto-balans-belogo" style={{ color: "#7c3aed" }}>баланс белого и цвет товара</Link>).
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Экспортируйте всё в <strong>sRGB</strong> с конвертацией, а не просто с пометкой.</li>
          <li style={styles.li}>Фото с современных iPhone по умолчанию в Display P3: в настройках экспорта выбирайте «Совместимый» или конвертируйте в редакторе.</li>
          <li style={styles.li}>Проверьте результат в обычном браузере, не только в просмотрщике ОС.</li>
          <li style={styles.li}>Для печатных товаров (упаковка, ткани) сверяйте с физическим образцом при дневном свете.</li>
        </ul>

        <h2 style={styles.h2}>Сжатие без потери чёткости</h2>
        <h3 style={styles.h3}>Порядок операций</h3>
        <p style={styles.p}>
          Порядок важнее настроек. Сначала вся ретушь и кроп в полном разрешении, затем уменьшение
          до целевого размера, затем резкость, и только после этого один экспорт в JPEG. Каждая
          повторная пересохранение JPEG добавляет потери, поэтому не гоняйте файл через
          мессенджеры и «оптимизаторы» между шагами.
        </p>
        <h3 style={styles.h3}>Резкость</h3>
        <p style={styles.p}>
          Лёгкое повышение резкости после уменьшения (радиус 0,3–0,6 px) компенсирует смягчение,
          которое делает площадка при своём ресайзе. Передержите — получите ореолы вокруг товара,
          на белом фоне они заметны сразу.
        </p>
        <h3 style={styles.h3}>Градиенты и однотонные фоны</h3>
        <p style={styles.p}>
          Плавные фоны в JPEG склонны к полосам (banding). Лечится небольшим шумом (1–2%) перед
          экспортом и качеством не ниже 88. Это особенно актуально для фонов, сгенерированных
          нейросетью: мягкий градиент выглядит чисто в оригинале и полосатым после сжатия.
        </p>

        <h2 style={styles.h2}>Метаданные, имена файлов, порядок</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Удалите EXIF с геолокацией: для карточки он не нужен, а телефонные снимки часто содержат координаты.</li>
          <li style={styles.li}>Имена файлов латиницей без пробелов и скобок: <code>sumka-chernaya-01.jpg</code>, а не <code>IMG (3) копия.JPG</code>.</li>
          <li style={styles.li}>Расширение в нижнем регистре, один формат в рамках артикула.</li>
          <li style={styles.li}>Нумерация по порядку показа: главный кадр — 01. Так проще загружать пакетом и не путать очередь.</li>
        </ul>

        <h2 style={styles.h2}>Чек-лист перед загрузкой</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Формат JPEG, качество 85–92 (PNG только для инфографики, если лимит позволяет).</li>
          <li style={styles.li}>Соотношение сторон 3:4, размер от 900 × 1200, лучше 1200 × 1600.</li>
          <li style={styles.li}>Вес файла 300 КБ – 1,5 МБ, в любом случае ниже лимита из кабинета.</li>
          <li style={styles.li}>Профиль sRGB, конвертация сделана при экспорте.</li>
          <li style={styles.li}>Исходник не апскейлен, ретушь выполнена до уменьшения.</li>
          <li style={styles.li}>Экспорт сделан один раз, без промежуточных пересохранений.</li>
          <li style={styles.li}>Резкость добавлена после уменьшения, ореолов нет.</li>
          <li style={styles.li}>На градиентных фонах нет полос при просмотре на 100%.</li>
          <li style={styles.li}>Текст на инфографике читается на экране телефона при зуме 2x.</li>
          <li style={styles.li}>EXIF и геометки удалены.</li>
          <li style={styles.li}>Имена файлов латиницей, номера по порядку показа.</li>
          <li style={styles.li}>Загруженная карточка открыта с телефона и компьютера, цвет совпадает с оригиналом.</li>
          <li style={styles.li}>Рядом лежит мастер-версия в максимальном качестве на случай смены требований.</li>
        </ul>

        <h2 style={styles.h2}>Как это упростить для большого каталога</h2>
        <p style={styles.p}>
          Вручную гонять 200 кадров через экспорт и проверку — день работы. Пакетная обработка
          в редакторе помогает, но не решает проблему качества самих исходников. В{" "}
          <Link href="/" style={{ color: "#7c3aed" }}>Aiviso</Link> фото генерируются сразу в 3:4
          (1200 × 1600), а при скачивании под Wildberries и Ozon подгоняются под 900 × 1200
          в sRGB — отдельный шаг экспорта не нужен. Остаётся проверить результат в кабинете и при
          необходимости пересоздать неудачный кадр.
        </p>
        <p style={styles.p}>
          Другие материалы про подготовку фото смотрите в{" "}
          <Link href="/blog" style={{ color: "#7c3aed" }}>блоге</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Нужны кадры сразу в нужном формате?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Открыть Aiviso</Link>
            {" "}— загрузите одно фото товара и скачайте готовые варианты под Wildberries и Ozon.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>Размеры фото для маркетплейсов: чек-лист</Link></li>
          <li><Link href="/blog/cvet-tovara-na-foto-balans-belogo" style={{ color: "#7c3aed" }}>Цвет товара на фото: баланс белого</Link></li>
          <li><Link href="/blog/kompozitsiya-foto-tovara" style={{ color: "#7c3aed" }}>Композиция фото товара</Link></li>
          <li><Link href="/blog/foto-dlya-wildberries" style={{ color: "#7c3aed" }}>Как сделать фото для Wildberries</Link></li>
        </ul>
      </article>
    </>
  );
}
