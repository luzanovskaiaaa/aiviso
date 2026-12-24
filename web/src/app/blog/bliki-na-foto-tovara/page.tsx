import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Блики на фото товара: как снять глянец и стекло — Aiviso",
  description: "Как снимать глянцевые, металлические и стеклянные товары без бликов для Wildberries и Ozon: свет, рассеиватели, поляризация и ретушь. Чек-листы.",
  alternates: { canonical: "/blog/bliki-na-foto-tovara" },
  openGraph: {
    title: "Блики на фото товара: как снять глянец и стекло",
    description: "Свет, рассеиватели, поляризация и ретушь: как убрать блики с фото товара для Wildberries и Ozon.",
    url: "/blog/bliki-na-foto-tovara",
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "блики на фото товара",
    "как снять глянцевый товар",
    "съёмка стекла и металла",
    "предметная съёмка без бликов",
    "фото для wildberries",
    "фото для ozon",
    "поляризационный фильтр для предметной съёмки",
    "убрать блики с фото",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Блики на фото товара: как снять глянец, металл и стекло для маркетплейса",
  description: "Практическое руководство по съёмке блестящих товаров без бликов: схема света, рассеиватели, поляризация, ретушь.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/bliki-na-foto-tovara",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Блики на фото товара", item: "https://aiviso.ru/blog/bliki-na-foto-tovara" },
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

export default function BlikiNaFotoTovara() {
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
          <span style={{ color: "#1f2937" }}>Блики на фото товара</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Блики на фото товара: как снять глянец, металл и стекло без пересветов
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 24 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Блик на упаковке, засвеченный край чайника или отражение окна в бутылке — три самые частые причины,
          почему карточка выглядит дёшево и получает возвраты «не как на фото». Разберём, откуда берутся блики
          и как убрать их за 30 минут с одной лампой, листом бумаги и телефоном.
        </p>

        <h2 style={styles.h2}>Почему блики бьют по продажам</h2>
        <p style={styles.p}>
          Покупатель на Wildberries и Ozon листает выдачу со скоростью 1–2 секунды на карточку. Белое пятно на
          главном фото читается как дефект: поверхность выглядит мятой, текст на упаковке нельзя прочитать, цвет
          непонятен. Вторая проблема — возвраты. Если на фото блестящий пластик выглядит матовым металлом (или
          наоборот), покупатель получает не то, что ожидал, и пишет в причине возврата «не соответствует описанию».
        </p>
        <p style={styles.p}>
          Пример из практики: продавец термокружек переснял главное фото, убрав блик со стенки, на которой был
          логотип. CTR карточки в поиске вырос с 3,1% до 4,3% за две недели, при неизменной цене и рекламе.
          Это один кейс, не гарантия, но направление понятно: чистая поверхность читается как качественный товар.
        </p>

        <h2 style={styles.h2}>Откуда берётся блик: одно правило оптики</h2>
        <p style={styles.p}>
          Угол падения света равен углу отражения. Если лампа стоит так, что её отражение «попадает» в объектив,
          вы видите блик. Всё остальное — следствия этого правила. Отсюда три способа бороться:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Сместить источник</strong> так, чтобы отражение уходило мимо камеры.</li>
          <li style={styles.li}><strong>Увеличить и смягчить источник</strong> — большое мягкое пятно света даёт плавный градиент вместо резкого блика.</li>
          <li style={styles.li}><strong>Поляризовать</strong> свет и снимать через фильтр — это гасит отражения на неметаллических поверхностях.</li>
        </ul>

        <h2 style={styles.h2}>Схема света для блестящих товаров</h2>
        <h3 style={styles.h3}>Рассеиватель вместо прямой лампы</h3>
        <p style={styles.p}>
          Прямая лампа или вспышка даёт маленькое яркое пятно отражения. Поставьте между лампой и товаром лист
          белой кальки, софтбокс или хотя бы белую простыню. Чем больше рассеиватель относительно товара, тем мягче
          блик. Ориентир: размер источника — минимум в 2 раза больше самого товара. Для кружки высотой 12 см
          нужен софтбокс от 40 × 40 см.
        </p>
        <h3 style={styles.h3}>Боковой свет и белые отражатели</h3>
        <p style={styles.p}>
          Для бутылок, банок и стекла работает схема «светлое поле»: источник стоит сбоку и чуть сзади, а с другой
          стороны — белый лист ватмана как отражатель. На краях товара появляются тонкие светлые линии, которые
          задают форму, а центр остаётся чистым. Стоит такой набор около 300 ₽ (два листа ватмана и скотч).
        </p>
        <h3 style={styles.h3}>Палатка для мелких предметов</h3>
        <p style={styles.p}>
          Украшения, часы, электроника до 15 см снимаются в лайт-кубе: свет приходит со всех сторон через белую
          ткань, и жёстких бликов почти нет. Куб 40 см с подсветкой стоит 1 500–3 000 ₽. Если делаете больше
          20 карточек, он окупится за первую партию.
        </p>

        <h2 style={styles.h2}>Поляризационный фильтр: что он гасит, а что нет</h2>
        <p style={styles.p}>
          Круговой поляризатор на объектив убирает отражения от стекла, лака, глянцевого пластика и упаковки.
          Эффект максимален, когда свет падает под углом около 55° к поверхности. На чистом металле (хром, зеркальная
          сталь) поляризатор почти не работает — там блики убирают только формой света.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Материал товара</th>
              <th style={styles.th}>Главная проблема</th>
              <th style={styles.th}>Что помогает</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Глянцевая упаковка, пластик</td>
              <td style={styles.td}>Белое пятно на тексте</td>
              <td style={styles.tdAccent}>Рассеиватель + поляризатор</td>
            </tr>
            <tr>
              <td style={styles.td}>Стекло, бутылки</td>
              <td style={styles.td}>Отражение окон и ламп</td>
              <td style={styles.tdAccent}>Светлое поле, боковой свет</td>
            </tr>
            <tr>
              <td style={styles.td}>Хром, зеркальная сталь</td>
              <td style={styles.td}>Отражается вся комната</td>
              <td style={styles.tdAccent}>Лайт-куб, большие белые экраны</td>
            </tr>
            <tr>
              <td style={styles.td}>Лакированное дерево</td>
              <td style={styles.td}>Яркие полосы вдоль волокон</td>
              <td style={styles.tdAccent}>Поляризатор, свет под углом 45°</td>
            </tr>
            <tr>
              <td style={styles.td}>Ювелирка, камни</td>
              <td style={styles.td}>Пересвет граней</td>
              <td style={styles.tdAccent}>Лайт-куб, 2 слабых источника</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Съёмка на телефон: что настроить</h2>
        <p style={styles.p}>
          Современного смартфона достаточно, если контролировать три вещи. Во-первых, выключите HDR и автоулучшение:
          они «вытягивают» тени и делают блик ещё контрастнее. Во-вторых, зафиксируйте экспозицию по самому светлому
          месту товара (долгий тап на экране и сдвиг ползунка вниз). В-третьих, снимайте на штатив или упор:
          при выдержке дольше 1/60 секунды рука смазывает мелкие детали.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Фон: белый лист бумаги или ватман, плавно загнутый к стене без угла.</li>
          <li style={styles.li}>Свет: окно сбоку + лист кальки между окном и товаром. Лампы накаливания не смешивайте с дневным светом.</li>
          <li style={styles.li}>Расстояние: отойдите на 1–1,5 метра и приблизьте зумом 2×, а не снимайте вплотную на широкий угол — так меньше искажений и бликов от самой камеры.</li>
          <li style={styles.li}>Чёрный экран: если мешает отражение вас или стены, закройте нужную сторону чёрным листом.</li>
        </ul>

        <h2 style={styles.h2}>Ретушь и AI: что можно исправить после съёмки</h2>
        <p style={styles.p}>
          Небольшой блик площадью до 5% кадра убирается в любом редакторе клоном или заливкой по содержимому.
          Если же пятно закрывает текст, логотип или швы, лучше переснять: восстановленная картинка может отличаться
          от реального товара, а это уже риск возвратов.
        </p>
        <p style={styles.p}>
          Рабочая схема для каталога: снимаете чистую предметку с мягким светом (даже с остаточными бликами на
          фоне), а дальше сцены, фоны и крупные планы делает генерация. В{" "}
          <Link href="/app" style={{ color: "#7c3aed" }}>кабинете Aiviso</Link> загружаете один исходник и получаете
          кадры 3:4 под Wildberries и Ozon; контроль соответствия сверяет результат с оригиналом, чтобы надписи
          и фурнитура не менялись. Подробнее про затраты — в статье{" "}
          <Link href="/blog/ai-vs-fotograf" style={{ color: "#7c3aed" }}>AI vs фотограф</Link>.
        </p>

        <h2 style={styles.h2}>Чек-лист: 12 пунктов перед загрузкой фото</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>На главном фото нет белых пятен площадью больше ~3% товара.</li>
          <li style={styles.li}>Текст на упаковке читается при увеличении на телефоне.</li>
          <li style={styles.li}>Нет отражения фотографа, окна или лампы на стекле и металле.</li>
          <li style={styles.li}>Цвет товара совпадает с реальным (сверьте с оригиналом при дневном свете).</li>
          <li style={styles.li}>Тени мягкие, без резких чёрных пятен под товаром.</li>
          <li style={styles.li}>Края товара не «съедены» пересветом на белом фоне.</li>
          <li style={styles.li}>Блестящая фактура видна, но не доминирует над формой.</li>
          <li style={styles.li}>Есть хотя бы один кадр крупным планом с фактурой материала.</li>
          <li style={styles.li}>Формат 3:4, для WB и Ozon одинаково 900 × 1200 px.</li>
          <li style={styles.li}>Разрешение исходника не ниже 1200 × 1600 px.</li>
          <li style={styles.li}>Файл без водяных знаков и рамок.</li>
          <li style={styles.li}>Сравнили миниатюру 200 px с конкурентами: ваш товар заметен и чист.</li>
        </ul>

        <h2 style={styles.h2}>Бюджет: сколько стоит убрать блики</h2>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Бумага и кальки:</strong> 300–500 ₽, закрывает 70% задач.</li>
          <li style={styles.li}><strong>Лайт-куб с подсветкой:</strong> 1 500–3 000 ₽ для мелочи.</li>
          <li style={styles.li}><strong>Поляризатор на объектив:</strong> 1 500–6 000 ₽, нужен для камеры, на телефон есть клипсы от 800 ₽.</li>
          <li style={styles.li}><strong>Студийная съёмка:</strong> 500–1 500 ₽ за кадр у фотографа, который умеет работать с глянцем.</li>
          <li style={styles.li}><strong>AI-кадры из чистой предметки:</strong> от 15 ₽ за кадр.</li>
        </ul>

        <h2 style={styles.h2}>Вывод</h2>
        <p style={styles.p}>
          Блики — это не вопрос дорогой техники, а вопрос положения и размера источника света. Большой рассеиватель,
          боковой свет и белые отражатели решают большинство случаев. Для остального есть поляризатор и лайт-куб.
          Один раз настройте схему, сфотографируйте предметку и дальше масштабируйте результат на весь каталог.
          Больше про съёмку по категориям — в{" "}
          <Link href="/blog" style={{ color: "#7c3aed" }}>блоге Aiviso</Link>, а главную страницу сервиса
          смотрите <Link href="/" style={{ color: "#7c3aed" }}>здесь</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Есть чистая предметка, но нужны сцены и крупные планы?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте кабинет Aiviso</Link>
            {" "}— загрузите одно фото и получите готовые кадры 3:4 для Wildberries и Ozon.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/foto-dlya-wildberries" style={{ color: "#7c3aed" }}>Как сделать фото для Wildberries в 2026</Link></li>
          <li><Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>Размеры фото для маркетплейсов: чек-лист</Link></li>
          <li><Link href="/blog/kak-fotografirovat-tovar-doma" style={{ color: "#7c3aed" }}>Как фотографировать товар дома</Link></li>
        </ul>
      </article>
    </>
  );
}
