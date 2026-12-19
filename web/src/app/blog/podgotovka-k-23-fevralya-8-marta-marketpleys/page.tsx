import type { Metadata } from "next";
import Link from "next/link";

const SLUG = "podgotovka-k-23-fevralya-8-marta-marketpleys";
const TITLE = "Подготовка к 23 февраля и 8 марта на WB и Ozon: план на 10 недель";
const DATE = "2026-12-19";

export const metadata: Metadata = {
  title: "23 февраля и 8 марта на WB и Ozon: план — Aiviso",
  description:
    "Как подготовить карточки к 23 февраля и 8 марта на Wildberries и Ozon: сроки поставок, подарочные фото, цены и чек-лист из 16 пунктов.",
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: "Подготовка к 23 февраля и 8 марта на WB и Ozon",
    description: "План на 10 недель: поставки, фото, цены и реклама к весенним подарочным пикам.",
    url: `/blog/${SLUG}`,
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "подготовка к 8 марта маркетплейс",
    "23 февраля wildberries",
    "подарки на 8 марта ozon",
    "сезонные товары wb",
    "весенний сезон маркетплейс",
    "карточка товара подарок",
    "календарь продаж 2027",
    "подготовка карточек к празднику",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description:
    "План подготовки карточек WB и Ozon к 23 февраля и 8 марта: сроки поставок, фото, цены, реклама и чек-лист.",
  image: "https://aiviso.ru/og.png",
  datePublished: DATE,
  dateModified: DATE,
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
    {
      "@type": "ListItem",
      position: 3,
      name: "Подготовка к 23 февраля и 8 марта",
      item: `https://aiviso.ru/blog/${SLUG}`,
    },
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
  link: { color: "#7c3aed", textDecoration: "underline" } as React.CSSProperties,
};

export default function Page() {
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
          <span style={{ color: "#1f2937" }}>Подготовка к 23 февраля и 8 марта</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Подготовка к 23 февраля и 8 марта на WB и Ozon: план на 10 недель
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 19 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Спрос на подарки к 23 февраля и 8 марта начинает расти за 3–4 недели до даты, а поставка
          на склад занимает ещё 1–2 недели. Если садиться за карточки в феврале, вы опоздаете.
          Ниже — пошаговый план, который нужно начать в январе, и чек-лист из 16 пунктов.
        </p>

        <h2 style={styles.h2}>Почему весенние праздники — это два разных пика</h2>
        <p style={styles.p}>
          Селлеры часто объединяют 23 февраля и 8 марта в «весенний сезон» и готовят одну карточку
          на оба повода. Это ошибка: покупатель, его мотивация и бюджет в этих двух пиках разные.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Параметр</th>
              <th style={styles.th}>23 февраля</th>
              <th style={styles.th}>8 марта</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Кто покупает</td>
              <td style={styles.td}>Женщины 25–45 для мужчин</td>
              <td style={styles.td}>Мужчины 25–55 и дети для женщин</td>
            </tr>
            <tr>
              <td style={styles.td}>Чек</td>
              <td style={styles.td}>300–1 500 ₽</td>
              <td style={styles.tdAccent}><strong>500–3 000 ₽</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Начало роста спроса</td>
              <td style={styles.td}>за 3 недели (с 1 февраля)</td>
              <td style={styles.td}>за 4 недели (с 8 февраля)</td>
            </tr>
            <tr>
              <td style={styles.td}>Пик заказов</td>
              <td style={styles.td}>10–18 февраля</td>
              <td style={styles.tdAccent}><strong>22 февраля – 3 марта</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Что важно в карточке</td>
              <td style={styles.td}>Практичность, полезность</td>
              <td style={styles.td}>Эмоция, упаковка, «готовый подарок»</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Ещё одна деталь: пик 8 марта в 1,5–2 раза выше по выручке, а окно приёмки на склады в
          конце февраля забито. Поэтому товары для 8 марта нужно привозить раньше, чем кажется.
        </p>

        <h2 style={styles.h2}>Таймлайн: что делать и когда</h2>
        <p style={styles.p}>Считаем назад от 8 марта — это самая поздняя и самая нагруженная дата.</p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Срок</th>
              <th style={styles.th}>Действие</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Неделя 1–2 (с 4 января)</td>
              <td style={styles.td}>Аудит каталога, выбор 5–10 товаров под праздник, расчёт остатков</td>
            </tr>
            <tr>
              <td style={styles.td}>Неделя 3–4 (с 18 января)</td>
              <td style={styles.td}>Закупка, упаковка, сборка наборов, предметная съёмка</td>
            </tr>
            <tr>
              <td style={styles.td}>Неделя 5–6 (с 1 февраля)</td>
              <td style={styles.td}>Поставка на склады, новые фото и тексты, проверка модерации</td>
            </tr>
            <tr>
              <td style={styles.td}>Неделя 7–8 (с 15 февраля)</td>
              <td style={styles.td}>Запуск рекламы, внешний трафик, контроль остатков</td>
            </tr>
            <tr>
              <td style={styles.td}>Неделя 9–10 (с 1 марта)</td>
              <td style={styles.td}>Доставка до 5 марта, дозаказы, разбор результатов</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Какие товары брать в праздничный ассортимент</h2>
        <h3 style={styles.h3}>Для 23 февраля</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Наборы для ухода за бородой и бритья, гигиена в подарочной коробке</li>
          <li style={styles.li}>Аксессуары: ремни, кошельки, термокружки, брелоки</li>
          <li style={styles.li}>Инструменты и мультитулы, наборы для авто</li>
          <li style={styles.li}>Носки и бельё в наборах по 3–5 штук — стабильный бестселлер</li>
        </ul>
        <h3 style={styles.h3}>Для 8 марта</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Косметика и уход в наборах, свечи, диффузоры</li>
          <li style={styles.li}>Украшения, платки, сумки, кошельки</li>
          <li style={styles.li}>Домашний текстиль, пледы, халаты</li>
          <li style={styles.li}>Искусственные цветы и декор, если нет проблем с хрупкостью</li>
        </ul>
        <p style={styles.p}>
          Правило отбора простое: берите товары с уже накопленными отзывами и рейтингом 4,6+. Новый
          артикул без отзывов за 4 недели до праздника не успеет набрать доверие. Подробнее про
          новые артикулы — в разборе{" "}
          <Link href="/blog/zapusk-novogo-tovara-marketpleys" style={styles.link}>запуска нового товара</Link>.
        </p>

        <h2 style={styles.h2}>Фото для подарочной карточки</h2>
        <p style={styles.p}>
          В праздничный период покупатель листает выдачу быстрее обычного и выбирает по картинке.
          Главное фото должно сразу отвечать на вопрос «это можно подарить?». Что работает:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Товар в коробке или с бантом на нейтральном или светлом тематическом фоне</li>
          <li style={styles.li}>Один акцент на повод: цвет упаковки, лента, открытка. Без перегруза надписями</li>
          <li style={styles.li}>Второй слайд — руки, дарящие подарок, или сцена вручения</li>
          <li style={styles.li}>Третий слайд — состав набора с цифрами: «5 предметов», «в коробке 24 × 18 см»</li>
          <li style={styles.li}>Формат 3:4 (900 × 1200) для WB и Ozon одинаково</li>
        </ul>
        <p style={styles.p}>
          Кейс: селлер продавал набор из свечи и диффузора за 890 ₽. В январе он заменил главное
          фото на кадр с набором в крафтовой коробке с лентой и добавил два lifestyle-слайда. К
          1 марта CTR вырос с 2,4% до 4,1%, а доля заказов с пометкой «в подарок» увеличилась
          вдвое. Фото пересобрали в Aiviso из одного исходника за вечер, без новой съёмки.
        </p>
        <p style={styles.p}>
          Как собрать такой кадр самостоятельно, разбираем в статье про{" "}
          <Link href="/blog/podarochnye-nabory-novyy-god" style={styles.link}>подарочные наборы</Link>.
          Там же — про упаковку и вес набора для расчёта логистики.
        </p>

        <h2 style={styles.h2}>Текст и заголовок: как поймать поисковый спрос</h2>
        <p style={styles.p}>
          Покупатели ищут не «набор косметики», а «подарок маме на 8 марта» или «набор мужчине на
          23 февраля». Добавьте повод в заголовок и в первые 200 символов описания, но без
          перегруза.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Формула: тип товара + кому + повод. Пример: «Набор для ухода за бородой мужчине в подарок на 23 февраля»</li>
          <li style={styles.li}>В характеристики добавьте «Повод» и «Назначение», если поле есть в категории</li>
          <li style={styles.li}>Уберите «дубликатные» слова вроде «подарок подарочный подарки»: WB и Ozon режут такие заголовки</li>
          <li style={styles.li}>Включите ключи «на день рождения», «коллеге», «учителю»: подарочные запросы шире, чем один праздник</li>
        </ul>
        <p style={styles.p}>
          Общие правила подбора слов — в гайде про{" "}
          <Link href="/blog/klyuchevye-slova-kartochki-wildberries" style={styles.link}>ключевые слова для Wildberries</Link>.
        </p>

        <h2 style={styles.h2}>Цена, акции и остатки</h2>
        <p style={styles.p}>
          В праздничные недели маркетплейсы запускают акции, и участие в них даёт буст в выдаче.
          Но считать скидку нужно заранее, иначе можно продавать в ноль.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Заложите в цену комиссию, логистику, рекламу 8–12% и возвраты 5–10%</li>
          <li style={styles.li}>Минимальная цена в акции — на 3–5% выше точки безубытка</li>
          <li style={styles.li}>Остаток считайте по формуле: средние продажи в день × 1,8 × число дней пика</li>
          <li style={styles.li}>Если остаток закончился на 4 дня раньше пика, позиции падают и восстанавливаются 2–3 недели</li>
        </ul>
        <p style={styles.p}>
          Для расчёта цены полезно держать под рукой{" "}
          <Link href="/blog/unit-ekonomika-marketpleis" style={styles.link}>формулу юнит-экономики</Link>.
        </p>

        <h2 style={styles.h2}>Реклама и внешний трафик</h2>
        <p style={styles.p}>
          Стоимость клика растёт в последние 10 дней перед праздником в 1,3–1,7 раза. Поэтому
          часть бюджета выгодно тратить раньше, когда конкуренция слабее.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Запуск рекламы на 8 марта — с 15 февраля, на 23 февраля — с 1 февраля</li>
          <li style={styles.li}>Поисковая реклама по подарочным запросам, в карточках-конкурентах только для лидеров категории</li>
          <li style={styles.li}>Ставки повышайте постепенно, по 10–15% раз в 2 дня, а не одним скачком</li>
          <li style={styles.li}>Внешний трафик (Telegram, VK) за 2–3 недели до даты даёт бонус к органике</li>
        </ul>

        <h2 style={styles.h2}>Чек-лист из 16 пунктов</h2>
        <h3 style={styles.h3}>Ассортимент и закупка</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Выбраны 5–10 товаров с рейтингом 4,6+ и историей продаж</li>
          <li style={styles.li}>Остаток посчитан по формуле, с запасом 15–20%</li>
          <li style={styles.li}>Для наборов готова упаковка и собрана тестовая партия</li>
          <li style={styles.li}>Дата отгрузки на склад — не позже 15 февраля для 8 марта</li>
        </ul>
        <h3 style={styles.h3}>Карточка</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Главное фото показывает подарочный формат</li>
          <li style={styles.li}>Есть слайд с составом и размерами набора</li>
          <li style={styles.li}>Заголовок содержит «кому» и «повод»</li>
          <li style={styles.li}>Заполнены характеристики «Повод» и «Назначение»</li>
          <li style={styles.li}>Описание отвечает на вопрос «чем порадует» в первых двух предложениях</li>
          <li style={styles.li}>Все фото в формате 3:4, 900 × 1200 и без текста мельче 24 пикселей</li>
        </ul>
        <h3 style={styles.h3}>Продвижение</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Рассчитана минимальная цена для акции</li>
          <li style={styles.li}>Реклама запущена по графику, ставки растут постепенно</li>
          <li style={styles.li}>Подготовлены 2–3 поста для Telegram или VK</li>
          <li style={styles.li}>Назначен ответственный за ответы на вопросы и отзывы в пик</li>
          <li style={styles.li}>Запланирован разбор итогов на 10 марта: что продалось, что осталось</li>
        </ul>

        <h2 style={styles.h2}>Три ошибки, которые стоят дороже всего</h2>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Поздняя поставка.</strong> Товар приехал на склад 25 февраля, а в карточке «доставка с 12 марта». Покупатель уходит к конкуренту с доставкой на завтра.</li>
          <li style={styles.li}><strong>Одна карточка на оба повода.</strong> Заголовок «подарок мужчине и женщине» не ранжируется ни по одному запросу.</li>
          <li style={styles.li}><strong>Тематические фото с запрещёнными элементами.</strong> Логотипы, рамки и акционные плашки на главном слайде отклоняются модерацией. Правила описаны в материале про{" "}
            <Link href="/blog/glavnoe-foto-kartochki" style={styles.link}>главное фото карточки</Link>.</li>
        </ul>

        <h2 style={styles.h2}>Итог</h2>
        <p style={styles.p}>
          Выигрывают не те, у кого больше бюджета, а те, кто начал в январе: поставка к 15 февраля,
          подарочные фото к 1 февраля, реклама за 3 недели до даты. На всю подготовку 5–10 товаров
          нужно около 10 рабочих дней, и большую часть времени съедает не фото, а поставка.
          Календарь остальных пиков года собран в материале про{" "}
          <Link href="/blog/marketingovyy-kalendar-marketpleys-2027" style={styles.link}>маркетинговый календарь на 2027</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Подарочные кадры за вечер, а не за неделю.</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте Aiviso</Link>
            {" "}— загрузите одно фото товара и получите подарочный lifestyle-кадр в формате 3:4 под WB и Ozon.
            На старте 13 кредитов бесплатно.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога</Link></li>
          <li><Link href="/blog/podarochnye-nabory-novyy-god" style={{ color: "#7c3aed" }}>Подарочные наборы: как упаковать и сфотографировать</Link></li>
          <li><Link href="/blog/sezonnye-tovary-kalendar-2026" style={{ color: "#7c3aed" }}>Сезонные товары: календарь продаж</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Aiviso: AI-фото для карточек WB и Ozon</Link></li>
        </ul>
      </article>
    </>
  );
}
