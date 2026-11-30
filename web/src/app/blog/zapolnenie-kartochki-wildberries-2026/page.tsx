import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Как заполнить карточку товара на Wildberries: руководство 2026 — Aiviso",
  description: "Пошаговое руководство: заголовок, характеристики, описание и фото для карточки на WB. Чек-лист из 20 пунктов, типичные ошибки и кейс: позиция с 84 на 11 без рекламы.",
  keywords: [
    "как заполнить карточку wildberries",
    "заполнение карточки товара wb",
    "карточка товара wildberries",
    "создание карточки wildberries",
    "заголовок карточки wb",
    "описание товара wildberries",
    "характеристики товара wb",
    "seo карточки wildberries",
    "оформление карточки маркетплейс",
  ],
  alternates: { canonical: "/blog/zapolnenie-kartochki-wildberries-2026" },
  openGraph: {
    title: "Как заполнить карточку товара на Wildberries: пошаговое руководство 2026",
    description: "Заголовок, характеристики, описание, фото — разбираем каждый блок с чек-листом из 20 пунктов и кейсом: позиция с 84 на 11 без рекламы.",
    url: "/blog/zapolnenie-kartochki-wildberries-2026",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Как заполнить карточку товара на Wildberries: пошаговое руководство 2026",
  description: "Пошаговое руководство по заполнению карточки товара на Wildberries: заголовок, характеристики, описание, фото и SEO. Чек-лист из 20 пунктов.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/zapolnenie-kartochki-wildberries-2026",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Заполнение карточки Wildberries 2026", item: "https://aiviso.ru/blog/zapolnenie-kartochki-wildberries-2026" },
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

export default function ZapolnenieKartochkiWildberries2026() {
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
          <span style={{ color: "#1f2937" }}>Заполнение карточки Wildberries 2026</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Как заполнить карточку товара на Wildberries: пошаговое руководство 2026
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>30 ноября 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Карточка товара на Wildberries — это ваш продавец, который работает круглосуточно. Большинство
          селлеров заполняют её наспех за 10 минут и теряют 40–60% потенциальных продаж. В этом гайде
          разбираем каждый блок карточки: что писать, как заполнять характеристики, какие фото нужны и
          где алгоритм WB прячет органический трафик.
        </p>

        <h2 style={styles.h2}>Почему плохо заполненная карточка убивает продажи</h2>
        <p style={styles.p}>
          WB-алгоритм ранжирует карточки по десяткам факторов. Среди них — полнота заполнения
          атрибутов, релевантность заголовка и конверсия. Если карточка заполнена на 40%, алгоритм
          не понимает, по каким запросам её показывать. Результат — карточка висит на 80–120-й позиции
          и собирает 2–5 показов в день вместо 500.
        </p>
        <p style={styles.p}>
          Один из наших клиентов в категории «Хранение на кухне» заполнил 11 из 23 обязательных
          атрибутов при запуске. Позиция по целевому запросу — 84-я, 3–4 заказа в неделю. После
          полного заполнения карточки без рекламы и без изменения цены — позиция 11-я, 28–34 заказа
          в неделю через месяц. Единственное изменение: заголовок, 23 атрибута и три дополнительных
          ключевых запроса в описании.
        </p>

        <h2 style={styles.h2}>Шаг 1 — Название товара: формула и ограничения</h2>
        <p style={styles.p}>
          Wildberries даёт 100 символов на название. Это не просто строка — это главный SEO-элемент
          карточки. WB индексирует слова из заголовка с наибольшим весом.
        </p>

        <h3 style={styles.h3}>Формула заголовка для WB</h3>
        <p style={styles.p}>
          Работающая структура: <strong>[Тип товара] [бренд/материал] [ключевой атрибут] [применение/аудитория]</strong>.
        </p>
        <p style={styles.p}>Примеры:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Плохо:</strong> «Контейнер для еды хороший большой»</li>
          <li style={styles.li}><strong>Хорошо:</strong> «Контейнер для еды стеклянный с крышкой 1л для холодильника»</li>
          <li style={styles.li}><strong>Плохо:</strong> «Крем женский увлажняющий хороший»</li>
          <li style={styles.li}><strong>Хорошо:</strong> «Крем для лица увлажняющий с гиалуроновой кислотой 50мл»</li>
        </ul>

        <h3 style={styles.h3}>Частые ошибки в названии</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Написание КАПСЛОКОМ — WB штрафует позицию за это</li>
          <li style={styles.li}>Перечисление одинаковых слов: «крем крем кремовый» — спам-фильтр</li>
          <li style={styles.li}>Слишком общий заголовок без ключевых атрибутов (размер, материал, применение)</li>
          <li style={styles.li}>Включение цены или акций в заголовок — запрещено правилами WB</li>
          <li style={styles.li}>Отсутствие бренда у брендированных товаров — теряете поисковый трафик по бренду</li>
        </ul>

        <h2 style={styles.h2}>Шаг 2 — Характеристики и атрибуты</h2>
        <p style={styles.p}>
          Это самый недооцениваемый блок карточки. Wildberries использует характеристики для двух целей:
          показывает покупателю в фильтрах и использует для ранжирования в поиске. Незаполненный атрибут —
          это запрос, по которому карточка никогда не появится.
        </p>

        <h3 style={styles.h3}>Что заполнять в первую очередь</h3>
        <p style={styles.p}>
          В каждой категории WB есть обязательные и рекомендованные атрибуты. Обязательные — видны красным
          при заполнении. Рекомендованные — WB не блокирует публикацию без них, но позиция страдает.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Категория</th>
              <th style={styles.th}>Ключевые атрибуты</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Одежда</td>
              <td style={styles.td}>Пол, возраст, материал состав %, страна, размерная сетка, сезон, стиль</td>
            </tr>
            <tr>
              <td style={styles.td}>Косметика</td>
              <td style={styles.td}>Объём, тип кожи, активные компоненты, страна-производитель, срок годности</td>
            </tr>
            <tr>
              <td style={styles.td}>Электроника</td>
              <td style={styles.td}>Мощность, совместимость, цвет, размеры, гарантия</td>
            </tr>
            <tr>
              <td style={styles.td}>Товары для дома</td>
              <td style={styles.td}>Материал, размеры, цвет, комплектация, страна</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Практическое правило: заполняйте все атрибуты, не только обязательные. Карточки с 90%+
          заполненностью получают на 25–40% больше показов, чем карточки с 50%.
        </p>

        <h3 style={styles.h3}>Как находить скрытые атрибуты</h3>
        <p style={styles.p}>
          Зайдите в карточки топ-3 конкурентов по вашему запросу и откройте вкладку «Характеристики».
          Скопируйте все атрибуты, которые они заполнили. Часть из них вы могли пропустить в своей
          карточке. Также сравните: если у конкурента 18 атрибутов, а у вас 9 — разница в позициях
          во многом объясняется именно этим.
        </p>

        <h2 style={styles.h2}>Шаг 3 — Описание товара</h2>
        <p style={styles.p}>
          WB даёт 5 000 символов на описание. Алгоритм индексирует текст описания — это важный
          источник органического трафика по длинным хвостам. При этом покупатель читает описание
          только если он уже рассматривает покупку — то есть, хорошее описание повышает конверсию,
          а не CTR.
        </p>
        <p style={styles.p}>
          Структура описания, которая работает:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Первые 2 предложения</strong> — главное преимущество и для кого товар. Покупатель принимает решение за 3 секунды.</li>
          <li style={styles.li}><strong>Решение проблемы</strong> — почему именно этот товар закрывает конкретную задачу. Не «качественный», а «не протекает при наклоне до 90 градусов».</li>
          <li style={styles.li}><strong>Технические детали</strong> — размеры, материал, совместимость. Снимайте возражения до того, как они появятся.</li>
          <li style={styles.li}><strong>Как использовать</strong> — коротко, 2–3 шага. Особенно важно для сложных товаров.</li>
          <li style={styles.li}><strong>Комплектация</strong> — что входит в коробку. Это один из самых частых вопросов в Q&A.</li>
        </ul>
        <p style={styles.p}>
          Важно: не копируйте описание с сайта производителя. WB индексирует уникальный контент лучше.
          Перепишите своими словами, добавив ключевые запросы естественно — не через запятую, а в
          контексте предложений.
        </p>
        <p style={styles.p}>
          Ссылка на детальный гайд: <Link href="/blog/opisanie-tovara-wb" style={{ color: "#7c3aed" }}>Как написать описание товара для Wildberries</Link>.
        </p>

        <h2 style={styles.h2}>Шаг 4 — Фотографии: состав и требования WB</h2>
        <p style={styles.p}>
          WB разрешает до 30 изображений на карточку. На практике оптимально 7–9 кадров — этого
          хватает чтобы показать товар со всех сторон, не утомив покупателя.
        </p>

        <h3 style={styles.h3}>Порядок слайдов</h3>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Слайд 1 — главное фото.</strong> Товар на белом или нейтральном фоне, крупно, без надписей. Это единственный кадр в листинге — от него зависит CTR.</li>
          <li style={styles.li}><strong>Слайд 2 — инфографика с главным преимуществом.</strong> Одно сильное УТП крупным текстом. Покупатели просматривают галерею быстро — второй слайд видят 60%.</li>
          <li style={styles.li}><strong>Слайды 3–5 — детали, ракурсы, функции.</strong> Покажите то, что не видно на первом фото: застёжку, текстуру, размер в руках.</li>
          <li style={styles.li}><strong>Слайд 6 — lifestyle.</strong> Товар в использовании, в интерьере, на модели. Переводит покупателя из режима «смотрю» в режим «хочу».</li>
          <li style={styles.li}><strong>Слайды 7–9 — размеры, состав, таблица.</strong> Технические данные для тех, кто дошёл до конца галереи — самые горячие покупатели.</li>
        </ul>

        <h3 style={styles.h3}>Технические требования WB к фото</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Формат: JPEG или PNG</li>
          <li style={styles.li}>Размер: минимум 900×1200 px, рекомендуется 1200×1600 px</li>
          <li style={styles.li}>Соотношение сторон: 3:4 (вертикальный формат)</li>
          <li style={styles.li}>Фон главного фото: белый (#FFFFFF) или нейтральный светлый</li>
          <li style={styles.li}>Без водяных знаков, без рамок, без логотипов поверх товара</li>
          <li style={styles.li}>Максимум 1 товар на главном фото (для не-комплектов)</li>
        </ul>
        <p style={styles.p}>
          Если нет бюджета на студийную съёмку — <Link href="/app" style={{ color: "#7c3aed" }}>AI-генерация в Aiviso</Link> создаёт
          профессиональные фото товара из одного снимка: lifestyle-сцены, нейтральные фоны,
          инфографику. Выходной формат — сразу 900×1200 для WB.
        </p>

        <h2 style={styles.h2}>Шаг 5 — SEO: ключевые слова вне заголовка</h2>
        <p style={styles.p}>
          Заголовок вмещает 100 символов — туда войдёт 3–5 ключевых запросов. Остальные нужно
          распределить по описанию и характеристикам. WB индексирует все поля карточки, но с
          разным весом.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Поле</th>
              <th style={styles.th}>Вес в поиске</th>
              <th style={styles.th}>Лимит</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Название</td>
              <td style={styles.tdAccent}><strong>Высокий</strong></td>
              <td style={styles.td}>100 символов</td>
            </tr>
            <tr>
              <td style={styles.td}>Характеристики</td>
              <td style={styles.tdAccent}><strong>Высокий</strong></td>
              <td style={styles.td}>Зависит от категории</td>
            </tr>
            <tr>
              <td style={styles.td}>Описание</td>
              <td style={styles.td}>Средний</td>
              <td style={styles.td}>5 000 символов</td>
            </tr>
            <tr>
              <td style={styles.td}>Комплектация</td>
              <td style={styles.td}>Низкий</td>
              <td style={styles.td}>1 000 символов</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Практический порядок работы с ключевыми словами:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Соберите 15–25 запросов через WB Stats, MPStats или бесплатно — через поисковые подсказки WB</li>
          <li style={styles.li}>Топ-3 высокочастотных — в заголовок</li>
          <li style={styles.li}>Топ-7 среднечастотных — в характеристики (в поле «Описание» атрибута или в само значение, где уместно)</li>
          <li style={styles.li}>Оставшиеся — равномерно в описание, по 1–2 раза, без концентрации</li>
          <li style={styles.li}>Низкочастотные запросы (100–500 показов/мес) — самые конкурентные с точки зрения отдачи на старте: мало конкурентов, есть спрос</li>
        </ul>

        <h2 style={styles.h2}>Шаг 6 — Цена и остатки при создании карточки</h2>
        <p style={styles.p}>
          Два фактора, которые часто игнорируют при заполнении, но которые влияют на то,
          получит ли карточка первые позиции в момент запуска.
        </p>
        <p style={styles.p}>
          <strong>Цена.</strong> WB показывает новые карточки в рамках ценового диапазона категории.
          Если выставить цену на 30%+ выше среднего — алгоритм почти не даст показов до первых продаж.
          На старте лучше зайти с ценой чуть ниже среднего, получить первые заказы и отзывы,
          затем поднять. Подробнее — в статье <Link href="/blog/cena-tovara-wildberries-ozon" style={{ color: "#7c3aed" }}>Как установить цену товара на Wildberries и Ozon</Link>.
        </p>
        <p style={styles.p}>
          <strong>Остатки.</strong> Нулевые остатки — это скрытый стоп-сигнал для алгоритма. WB
          понижает позицию карточки с нулём на складе почти мгновенно. При запуске заводите минимум
          20–30 единиц — достаточно чтобы алгоритм начал показы и вы увидели первый спрос.
        </p>

        <h2 style={styles.h2}>Чек-лист заполнения карточки Wildberries: 20 пунктов</h2>
        <p style={styles.p}>
          Пройдитесь по каждому пункту перед публикацией новой карточки или при аудите существующей:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Заголовок занимает 80–100 символов (не короче)</li>
          <li style={styles.li}>В заголовке есть тип товара, материал/бренд и применение</li>
          <li style={styles.li}>Заголовок написан в нормальном регистре (не КАПСЛОК)</li>
          <li style={styles.li}>Все обязательные атрибуты заполнены (нет красных полей)</li>
          <li style={styles.li}>Заполнено не менее 80% рекомендованных атрибутов</li>
          <li style={styles.li}>Страна-производитель указана корректно</li>
          <li style={styles.li}>Описание уникальное (не скопировано с сайта производителя)</li>
          <li style={styles.li}>Первые 2 предложения описания содержат главное преимущество</li>
          <li style={styles.li}>В описании — 5–8 ключевых запросов, распределённых естественно</li>
          <li style={styles.li}>Комплектация заполнена (что входит в упаковку)</li>
          <li style={styles.li}>Загружено минимум 7 фотографий</li>
          <li style={styles.li}>Главное фото: белый фон, товар крупно, без логотипов поверх</li>
          <li style={styles.li}>Размер фото не менее 900×1200 px, формат 3:4</li>
          <li style={styles.li}>Есть инфографика (хотя бы на 2-м слайде)</li>
          <li style={styles.li}>Есть lifestyle-кадр (товар в использовании или в интерьере)</li>
          <li style={styles.li}>Размеры и габариты указаны точно (соответствуют физическому товару)</li>
          <li style={styles.li}>Цена находится в диапазоне ±20% от среднего по категории</li>
          <li style={styles.li}>На складе не менее 20 единиц при запуске</li>
          <li style={styles.li}>Категория выбрана правильно (не «Другое», а конкретная подкатегория)</li>
          <li style={styles.li}>Артикул поставщика уникален и не совпадает с другими карточками</li>
        </ul>

        <h2 style={styles.h2}>Что делать, если карточка заполнена, но продаж нет</h2>
        <p style={styles.p}>
          Первые 7–14 дней после публикации — алгоритм собирает данные. Если CTR низкий (ниже 1,5%),
          проблема скорее всего в главном фото. Если CTR нормальный (2–4%), но конверсия слабая (ниже
          2%) — покупатели заходят, но не покупают. Это сигнал на работу с описанием, ценой или
          составом фотогалереи.
        </p>
        <p style={styles.p}>
          Инструмент диагностики за 15 минут — в статье{" "}
          <Link href="/blog/audit-kartochki-tovara" style={{ color: "#7c3aed" }}>Аудит карточки товара на Wildberries и Ozon</Link>.
        </p>
        <p style={styles.p}>
          Если нужны новые фото быстро — загрузите исходник в{" "}
          <Link href="/app" style={{ color: "#7c3aed" }}>Aiviso</Link> и получите
          готовый lifestyle-кадр и инфографику за 2 минуты без студии и без дизайнера.
        </p>

        <div style={{ marginTop: 48, padding: "24px 28px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 700, color: "#5b21b6" }}>
            Нужны профессиональные фото для карточки без студии?
          </p>
          <p style={{ margin: "0 0 16px", fontSize: 15, color: "#374151" }}>
            Загрузите фото товара в Aiviso — AI создаст lifestyle-сцены, инфографику и чистый белый фон
            в формате 900×1200 для Wildberries. Первые 13 кредитов бесплатно.
          </p>
          <Link
            href="/app"
            style={{
              display: "inline-block",
              background: "#7c3aed",
              color: "white",
              padding: "12px 24px",
              borderRadius: 10,
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            Попробовать бесплатно
          </Link>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}><Link href="/blog/seo-kartochki-wildberries" style={{ color: "#7c3aed" }}>SEO для карточки Wildberries в 2026: пошаговый гайд</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/opisanie-tovara-wb" style={{ color: "#7c3aed" }}>Как написать описание товара для Wildberries: полное руководство</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки товара: 8 правил первого слайда</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога Aiviso</Link></li>
        </ul>
      </article>
    </>
  );
}
