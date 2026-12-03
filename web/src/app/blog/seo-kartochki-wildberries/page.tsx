import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SEO для карточки Wildberries в 2026: пошаговый гайд — Aiviso",
  description: "Как попасть в топ поиска WB без рекламы: ключевые слова, заголовок, характеристики, описание и фото. Чек-лист из 28 пунктов и кейс: с 91 на 14 место за 5 недель.",
  keywords: [
    "seo wildberries",
    "seo карточки wildberries",
    "ключевые слова wildberries",
    "как поднять позиции на вб",
    "продвижение карточки wildberries",
    "оптимизация карточки wb",
    "органический трафик wildberries",
    "как попасть в топ wildberries",
    "seo для маркетплейса",
  ],
  alternates: { canonical: "/blog/seo-kartochki-wildberries" },
  openGraph: {
    title: "SEO для карточки Wildberries в 2026: пошаговый гайд",
    description: "Ключевые слова, заголовок, атрибуты и фото — разбираем все факторы ранжирования WB с чек-листом из 28 пунктов.",
    url: "/blog/seo-kartochki-wildberries",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SEO для карточки Wildberries в 2026: пошаговый гайд для селлеров",
  description: "Как попасть в топ поиска WB без рекламы. Ключевые слова, заголовок, характеристики, описание и фото — чек-лист из 28 пунктов.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/seo-kartochki-wildberries",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "SEO для карточки Wildberries", item: "https://aiviso.ru/blog/seo-kartochki-wildberries" },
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

export default function SeoKartochkiWildberries() {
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
          <span style={{ color: "#1f2937" }}>SEO для карточки Wildberries</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          SEO для карточки Wildberries в 2026: пошаговый гайд
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 3 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Wildberries показывает карточку по ключевым словам — и 70% всех продаж идут с первой страницы
          поиска без единого рубля рекламы. В этом гайде разбираем, как работает алгоритм WB, куда вставлять
          ключи и что реально влияет на позицию в 2026 году.
        </p>

        <div style={{ background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 12, padding: "16px 20px", marginBottom: 32 }}>
          <strong style={{ color: "#5b21b6" }}>Кейс:</strong>{" "}
          <span style={{ color: "#374151" }}>
            Продавец матрасов-топперов из Екатеринбурга держался на 91-й позиции по запросу «матрас топпер».
            После полного SEO-аудита карточки — переписали заголовок, заполнили 19 из 23 атрибутов
            и заменили главное фото — через 5 недель позиция поднялась до 14 места. Выручка выросла
            с 48 000 до 174 000 ₽ в месяц без единого рубля в рекламу.
          </span>
        </div>

        <h2 style={styles.h2}>Как работает поиск Wildberries</h2>
        <p style={styles.p}>
          WB — это поисковик с e-commerce логикой. Алгоритм ранжирует карточки по двум группам факторов:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Текстовая релевантность</strong> — насколько карточка соответствует запросу пользователя. Это заголовок, характеристики, описание.</li>
          <li style={styles.li}><strong>Поведенческие метрики</strong> — CTR (кликают ли на карточку из листинга), конверсия (добавляют ли в корзину), выкуп (получают ли товар без возврата), отзывы и рейтинг.</li>
        </ul>
        <p style={styles.p}>
          Текстовая релевантность — это <strong>вход</strong> в выдачу: без нужных слов алгоритм вас
          просто не покажет по запросу. Поведенческие метрики — это <strong>рост</strong> внутри выдачи:
          они определяют, будете ли вы на 50-й позиции или на 5-й.
        </p>
        <p style={styles.p}>
          Вывод: без SEO нельзя попасть в выдачу, но одного SEO недостаточно — нужно чтобы пользователи
          кликали и покупали. Поэтому оптимизация фото и текст — одинаково важны.
        </p>

        <h2 style={styles.h2}>Шаг 1. Собери семантическое ядро</h2>
        <p style={styles.p}>
          Семантическое ядро — это список запросов, по которым вы хотите показываться в поиске WB.
          Задача: собрать 20–50 релевантных запросов разной частотности.
        </p>

        <h3 style={styles.h3}>Где брать ключевые слова</h3>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Поиск WB.</strong> Вводите главный запрос — WB подсказывает популярные варианты в выпадающем списке. Это самый ценный источник: подсказки = реальные запросы покупателей.</li>
          <li style={styles.li}><strong>Личный кабинет WB → Аналитика → Поисковые запросы.</strong> Показывает реальные запросы, по которым находили вашу карточку. Там же видно частотность.</li>
          <li style={styles.li}><strong>Карточки конкурентов из ТОП-10.</strong> Смотрите их заголовки и описания — там всегда есть ключи которые вы не догадались включить.</li>
          <li style={styles.li}><strong>Платные инструменты</strong> (MPStats, Sellmonitor, Moneyplace) — дают точную частотность, но бесплатные методы обычно достаточны для старта.</li>
        </ul>

        <h3 style={styles.h3}>Как сгруппировать ключи</h3>
        <p style={styles.p}>Разделите запросы на три группы:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Высокочастотные (ВЧ)</strong> — 1–3 слова, тысячи запросов/мес. Пример: «кроссовки мужские». Конкурентные, сложно занять первые строки.</li>
          <li style={styles.li}><strong>Среднечастотные (СЧ)</strong> — 3–5 слов, сотни запросов/мес. Пример: «кроссовки мужские для бега». Основа вашего SEO.</li>
          <li style={styles.li}><strong>Низкочастотные (НЧ)</strong> — 5+ слов, десятки запросов/мес. Пример: «кроссовки мужские для бега чёрные 42». Мало трафика, но почти нет конкуренции.</li>
        </ul>
        <p style={styles.p}>
          Новые карточки без рейтинга лучше начинать с СЧ и НЧ — там проще попасть в топ,
          накопить первые конверсии и дать алгоритму сигнал что товар покупают.
        </p>

        <h2 style={styles.h2}>Шаг 2. Заголовок — самый важный элемент</h2>
        <p style={styles.p}>
          Заголовок — это главный SEO-элемент карточки на WB. Он влияет на текстовую релевантность
          сильнее всего. Wildberries даёт до 100 символов.
        </p>

        <h3 style={styles.h3}>Формула заголовка WB</h3>
        <div style={{ background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 10, padding: "14px 18px", margin: "12px 0" }}>
          <code style={{ color: "#5b21b6", fontWeight: 600 }}>
            [Тип товара] [Бренд/материал] [ключевой атрибут 1] [ключевой атрибут 2] [назначение/ЦА]
          </code>
        </div>
        <p style={styles.p}>Примеры:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Плохо: «Кроссовки NOVA» — нет ключей, нет характеристик</li>
          <li style={styles.li}>Хорошо: «Кроссовки мужские для бега NOVA сетка чёрные лёгкие» — 7 ключей в одной строке</li>
          <li style={styles.li}>Плохо: «Матрас топпер мягкий удобный уютный для сна» — прилагательные без пользы</li>
          <li style={styles.li}>Хорошо: «Матрас-топпер 160×200 высота 5 см латекс белый двуспальный» — конкретные характеристики = поисковые запросы покупателей</li>
        </ul>

        <h3 style={styles.h3}>Чего избегать в заголовке</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Избыточный спам ключами: «кроссовки кроссовки мужские кроссовки для бега» — алгоритм WB это фильтрует</li>
          <li style={styles.li}>Заглавные буквы в каждом слове — WB штрафует за это в видимости</li>
          <li style={styles.li}>Несоответствие товару — если напишете «кроссовки Nike», а продаёте no-name, получите жалобы и блокировку</li>
        </ul>

        <h2 style={styles.h2}>Шаг 3. Характеристики (атрибуты) — 40% SEO-веса</h2>
        <p style={styles.p}>
          Большинство продавцов недооценивают раздел «Характеристики». Между тем по данным
          независимых тестов, заполнение атрибутов на 80%+ даёт прирост позиции в поиске
          сопоставимый с переписанным заголовком.
        </p>
        <p style={styles.p}>
          WB индексирует значения атрибутов как поисковые ключи. Если покупатель ищет
          «постельное бельё 2 спальное 100% хлопок» — WB проверяет, указан ли материал «хлопок»
          и размер «2 спальный» в характеристиках вашей карточки.
        </p>

        <h3 style={styles.h3}>Как заполнять характеристики</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Заполняйте <strong>все доступные поля</strong> — WB обычно даёт 15–30 атрибутов по категории. Незаполненный атрибут = пропущенный ключ.</li>
          <li style={styles.li}>Используйте <strong>множественные значения</strong> где доступно: цвет «синий» и «тёмно-синий», назначение «для дома» и «для офиса».</li>
          <li style={styles.li}>Проверяйте <strong>значения конкурентов из ТОП-5</strong> — смотрите как они заполнили тот же атрибут и берите их формулировки.</li>
          <li style={styles.li}>Не оставляйте поле «Описание» в атрибутах пустым — туда можно вписать дополнительные ключи которые не вошли в заголовок.</li>
        </ul>

        <h2 style={styles.h2}>Шаг 4. Описание товара</h2>
        <p style={styles.p}>
          Описание на WB влияет на SEO слабее заголовка и характеристик, но всё равно индексируется.
          Главная задача описания — поведенческая: убедить покупателя добавить товар в корзину
          после того как он кликнул на карточку.
        </p>
        <p style={styles.p}>Оптимальный объём: 800–1 500 символов. Структура:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Первые 150 символов</strong> — самое важное (что за товар, главное преимущество). WB показывает их в превью.</li>
          <li style={styles.li}><strong>Технические характеристики списком</strong> — то что не поместилось в атрибуты (состав, комплектация, размеры).</li>
          <li style={styles.li}><strong>Сценарии использования</strong> — «подходит для...», «используется когда...». Снимают возражения до покупки.</li>
          <li style={styles.li}><strong>Последний абзац</strong> — снятие страха возврата: «если размер не подошёл — обмен без вопросов».</li>
        </ul>
        <p style={styles.p}>
          Вставляйте ключевые слова в описание естественно — по 1–2 раза, не кучей. «Мужские беговые
          кроссовки с дышащей сеткой подходят для» читается нормально, а «кроссовки мужские кроссовки
          беговые кроссовки купить» — нет.
        </p>

        <h2 style={styles.h2}>Шаг 5. Фото — поведенческий SEO-фактор</h2>
        <p style={styles.p}>
          Фото не влияет на текстовую релевантность напрямую, но <strong>сильно влияет на CTR</strong> —
          а CTR WB учитывает как сигнал качества. Карточка с CTR 4% получает больше показов, чем
          карточка с CTR 1.5% при одинаковом тексте.
        </p>

        <h3 style={styles.h3}>Что поднимает CTR</h3>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Правильный кроп 3:4.</strong> Wildberries показывает карточки в вертикальном формате. Если товар занимает меньше 70% кадра — вы теряете площадь и внимание покупателя.</li>
          <li style={styles.li}><strong>Контрастный фон.</strong> Белый фон работает для большинства категорий, но конкуренты с таким же белым — сливаются. Лёгкий lifestyle-фон или нейтральный цвет выделяет карточку в листинге.</li>
          <li style={styles.li}><strong>Инфографика на втором слайде.</strong> В листинге WB при наведении пролистывает первые 3 кадра. Второй слайд с ключевыми USP повышает конверсию даже без клика.</li>
          <li style={styles.li}><strong>Lifestyle на первом слайде.</strong> Одежда, домашний декор, детские товары — покупатели кликают на контекст, а не на предмет на белом фоне.</li>
        </ul>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Категория</th>
              <th style={styles.th}>Оптимальный первый слайд</th>
              <th style={styles.th}>Средний CTR</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Одежда и обувь</td>
              <td style={styles.td}>Модель или lifestyle-сцена</td>
              <td style={styles.tdAccent}><strong>3.5–6%</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Товары для дома</td>
              <td style={styles.td}>Товар в интерьере</td>
              <td style={styles.tdAccent}><strong>2.5–4.5%</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Электроника</td>
              <td style={styles.td}>Предмет на нейтральном фоне + инфо</td>
              <td style={styles.tdAccent}><strong>2–3.5%</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Косметика</td>
              <td style={styles.td}>Упаковка крупно + текстура / нанесение</td>
              <td style={styles.tdAccent}><strong>3–5%</strong></td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Шаг 6. Отзывы и рейтинг</h2>
        <p style={styles.p}>
          WB явно учитывает рейтинг продавца и количество отзывов при ранжировании.
          Карточка с рейтингом 4.8 и 200 отзывами получает преимущество перед карточкой
          4.2 и 20 отзывами даже при одинаковом SEO-тексте.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Первые 10–15 отзывов критичны — они влияют на позицию больше следующих 100.</li>
          <li style={styles.li}>Отвечайте на все отзывы (особенно негативные) в течение 24 часов — это влияет на рейтинг магазина.</li>
          <li style={styles.li}>Вкладыш в упаковку с просьбой оставить отзыв — легальный способ ускорить набор отзывов. Сканируемый QR с deep-link на карточку повышает конверсию вкладыша с 2% до 8%.</li>
        </ul>

        <h2 style={styles.h2}>Шаг 7. Технические факторы</h2>

        <h3 style={styles.h3}>Остатки на складе</h3>
        <p style={styles.p}>
          WB не показывает карточки без остатка — это жёсткое правило. Даже хорошо
          оптимизированная карточка с нулевым остатком теряет все позиции и накопленную
          историю. Страховой запас для быстрых товаров — 30 дней продаж.
        </p>

        <h3 style={styles.h3}>Индекс локализации</h3>
        <p style={styles.p}>
          WB показывает покупателям товары с ближайших складов. Если ваш товар лежит только
          в Москве, а покупатель из Новосибирска — алгоритм понизит вашу карточку для этого
          региона. Распределяйте остатки по региональным складам (Екатеринбург, Краснодар,
          Казань) для роста органики в этих регионах.
        </p>

        <h3 style={styles.h3}>Процент выкупа</h3>
        <p style={styles.p}>
          Высокий процент возвратов сигнализирует алгоритму: товар не соответствует ожиданиям.
          Прямая причина — несоответствие фото реальному товару. Нормы выкупа по категориям:
          одежда 40–55%, товары для дома 75–85%, электроника 85–92%.
        </p>

        <h2 style={styles.h2}>Чек-лист SEO для карточки Wildberries — 28 пунктов</h2>

        <h3 style={styles.h3}>Семантика</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Собрано 20+ ключевых запросов по товару</li>
          <li style={styles.li}>Есть ВЧ, СЧ и НЧ запросы</li>
          <li style={styles.li}>Проверена частотность через поиск WB или платный инструмент</li>
          <li style={styles.li}>Изучены заголовки и атрибуты ТОП-5 конкурентов</li>
        </ul>

        <h3 style={styles.h3}>Заголовок</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Длина 70–100 символов</li>
          <li style={styles.li}>Главный ВЧ-запрос — первые 2–3 слова</li>
          <li style={styles.li}>Включены 3–5 уточняющих атрибутов (размер, материал, цвет, назначение)</li>
          <li style={styles.li}>Нет избыточного повтора одного слова</li>
          <li style={styles.li}>Нет заглавных букв в каждом слове</li>
        </ul>

        <h3 style={styles.h3}>Характеристики</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Заполнено 80%+ атрибутов по категории</li>
          <li style={styles.li}>Материал, размеры, цвет заполнены точно</li>
          <li style={styles.li}>Использованы множественные значения где доступно</li>
          <li style={styles.li}>Заполнено поле «Описание» в атрибутах</li>
          <li style={styles.li}>Проверены синонимы атрибутов у конкурентов</li>
        </ul>

        <h3 style={styles.h3}>Описание</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Объём 800–1 500 символов</li>
          <li style={styles.li}>Первые 150 символов содержат главный ключ</li>
          <li style={styles.li}>Есть сценарии использования</li>
          <li style={styles.li}>Есть блок с техническими характеристиками</li>
          <li style={styles.li}>Ключи вставлены естественно, без спама</li>
        </ul>

        <h3 style={styles.h3}>Фото</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Главное фото в формате 3:4, размер 900×1200</li>
          <li style={styles.li}>Товар занимает 70%+ кадра</li>
          <li style={styles.li}>Второй слайд — инфографика с ключевыми USP</li>
          <li style={styles.li}>Lifestyle-кадр в комплекте слайдов</li>
          <li style={styles.li}>CTR карточки выше 2% (мониторинг в ЛК)</li>
        </ul>

        <h3 style={styles.h3}>Коммерческие факторы</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Рейтинг карточки 4.5+</li>
          <li style={styles.li}>Есть минимум 10 отзывов</li>
          <li style={styles.li}>Остатки ненулевые на ключевых складах</li>
          <li style={styles.li}>Индекс локализации 70%+</li>
          <li style={styles.li}>Процент выкупа соответствует норме по категории</li>
        </ul>

        <h2 style={styles.h2}>Сколько времени занимает SEO-эффект</h2>
        <p style={styles.p}>
          Wildberries переиндексирует карточку после изменений в течение 1–3 дней. Первые
          результаты по позициям видны через 1–2 недели. Полный эффект от SEO-оптимизации —
          через 4–6 недель, когда накапливаются поведенческие сигналы от новых позиций.
        </p>
        <p style={styles.p}>
          Не меняйте всё сразу и не смотрите позиции ежедневно — это создаёт лишний стресс.
          Оптимальный ритм: полная оптимизация, мониторинг через 2 недели, корректировка.
        </p>

        <h2 style={styles.h2}>SEO или реклама — что выбрать</h2>
        <p style={styles.p}>
          Реклама и SEO работают по-разному:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Параметр</th>
              <th style={styles.th}>Реклама WB</th>
              <th style={styles.th}>Органическое SEO</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Скорость результата</td>
              <td style={styles.td}>Сразу</td>
              <td style={styles.tdAccent}>2–6 недель</td>
            </tr>
            <tr>
              <td style={styles.td}>Стоимость клика</td>
              <td style={styles.td}>15–80 ₽/клик</td>
              <td style={styles.tdAccent}>0 ₽</td>
            </tr>
            <tr>
              <td style={styles.td}>Что происходит при остановке</td>
              <td style={styles.td}>Трафик падает до нуля</td>
              <td style={styles.tdAccent}>Позиции сохраняются</td>
            </tr>
            <tr>
              <td style={styles.td}>Масштабируемость</td>
              <td style={styles.td}>Линейно дорожает</td>
              <td style={styles.tdAccent}>Работает на все SKU</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Оптимальная стратегия: сначала SEO-оптимизация (1–2 недели), потом реклама —
          она даёт первые конверсии, которые разгоняют органические позиции. Запускать
          рекламу на карточку без SEO-оптимизации — платить за трафик который не конвертируется.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>SEO без правильного фото не работает.</strong>{" "}
            Даже отличный заголовок не поможет, если CTR карточки 1% — алгоритм WB опустит её ниже.{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>
              Попробуйте Aiviso
            </Link>
            {" "}— загрузите фото товара, получите lifestyle-кадр для первого слайда и инфографику для второго.
            13 кредитов на старте бесплатно.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}><Link href="/blog/seo-kartochki-ozon-2026" style={{ color: "#7c3aed" }}>SEO для карточки Ozon в 2026: пошаговый гайд</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки товара: 8 правил первого слайда</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/klyuchevye-slova-kartochki-wildberries" style={{ color: "#7c3aed" }}>Ключевые слова для карточки на Wildberries: пошаговый гайд</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога</Link></li>
        </ul>
      </article>
    </>
  );
}
