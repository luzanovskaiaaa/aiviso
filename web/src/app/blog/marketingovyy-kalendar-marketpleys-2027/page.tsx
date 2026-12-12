import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Маркетинговый календарь маркетплейса на 2027 — Aiviso",
  description: "Все пики продаж, акции WB и Ozon, сроки подготовки карточек и фото на 2027 год. Чек-лист из 14 пунктов и кейс: +2.1 млн ₽/мес без новых SKU.",
  keywords: [
    "маркетинговый календарь маркетплейс 2027",
    "акции wildberries 2027",
    "акции ozon 2027",
    "пики продаж маркетплейс",
    "сезонные продажи wb ozon",
    "когда готовить карточки к сезону",
    "черная пятница 2027",
    "11.11 2027",
    "новый год маркетплейс",
  ],
  alternates: { canonical: "/blog/marketingovyy-kalendar-marketpleys-2027" },
  openGraph: {
    title: "Маркетинговый календарь для маркетплейса на 2027",
    description: "Все пики продаж, акции WB и Ozon, сроки подготовки карточек и фото на весь 2027 год.",
    url: "/blog/marketingovyy-kalendar-marketpleys-2027",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Маркетинговый календарь для маркетплейса на 2027: все пики, акции и сроки подготовки",
  description: "Полный маркетинговый календарь для продавцов Wildberries и Ozon на 2027 год: пики продаж, даты акций, когда обновлять карточки и фото.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/marketingovyy-kalendar-marketpleys-2027",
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
      name: "Маркетинговый календарь 2027",
      item: "https://aiviso.ru/blog/marketingovyy-kalendar-marketpleys-2027",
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
};

export default function MarketingovyyKalendarMarketpleys2027() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <article
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "48px 20px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#1f2937",
          lineHeight: 1.75,
          fontSize: 16,
        }}
      >
        <nav aria-label="Хлебные крошки" style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Главная</Link>
          {" → "}
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Блог</Link>
          {" → "}
          <span style={{ color: "#1f2937" }}>Маркетинговый календарь 2027</span>
        </nav>

        <h1
          style={{
            fontSize: "clamp(28px, 6vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            margin: "8px 0 12px",
            lineHeight: 1.15,
          }}
        >
          Маркетинговый календарь для маркетплейса на 2027: все пики, акции и сроки подготовки
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>12 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Продавцы, которые готовятся к пикам за 30–45 дней, зарабатывают в 2–3 раза больше тех, кто
          реагирует по факту. Один из наших клиентов в категории «Товары для дома» вырос с 850 000 до
          2 950 000 ₽/мес за год — без новых SKU, просто переключившись с реактивного на плановый
          подход. Вот полный календарь на 2027 год, который поможет сделать то же самое.
        </p>

        <h2 style={styles.h2}>Почему «успею потом» стоит денег</h2>
        <p style={styles.p}>
          WB и Ozon начинают поднимать в поиске карточки с релевантными ключами и накопленными отзывами
          задолго до пика. Если обновить фото за 3 дня до 8 Марта — алгоритм не успеет переиндексировать
          карточку. Если отправить поставку за неделю до 11.11 — приёмка не успеет пройти, и товар
          встретит пик вне продажи.
        </p>
        <p style={styles.p}>
          Правило трёх горизонтов: <strong>фото и контент обновляй за 30–45 дней</strong> до пика,
          <strong> сток завози за 21–28 дней</strong>, <strong>цену и акции настраивай за 7–14 дней</strong>.
        </p>

        <h2 style={styles.h2}>Таблица пиков 2027 по месяцам</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Дата / период</th>
              <th style={styles.th}>Событие</th>
              <th style={styles.th}>Категории-лидеры</th>
              <th style={styles.th}>Готовить с</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>1–10 января</td>
              <td style={styles.td}>Новогодний хвост + ликвидация</td>
              <td style={styles.td}>Подарки, сладости, декор</td>
              <td style={styles.tdAccent}>1 декабря</td>
            </tr>
            <tr>
              <td style={styles.td}>14 февраля</td>
              <td style={styles.td}>День влюблённых</td>
              <td style={styles.td}>Украшения, косметика, сладости</td>
              <td style={styles.tdAccent}>1 января</td>
            </tr>
            <tr>
              <td style={styles.td}>23 февраля</td>
              <td style={styles.td}>День защитника Отечества</td>
              <td style={styles.td}>Инструменты, электроника, носки, галстуки</td>
              <td style={styles.tdAccent}>26 января</td>
            </tr>
            <tr>
              <td style={styles.td}>8 марта</td>
              <td style={styles.td}>Международный женский день</td>
              <td style={styles.td}>Косметика, парфюм, украшения, цветы, одежда</td>
              <td style={styles.tdAccent}>26 января</td>
            </tr>
            <tr>
              <td style={styles.td}>Май (праздники)</td>
              <td style={styles.td}>1 и 9 мая + начало дачного сезона</td>
              <td style={styles.td}>Садовый инвентарь, мангалы, одежда</td>
              <td style={styles.tdAccent}>1 апреля</td>
            </tr>
            <tr>
              <td style={styles.td}>Июнь–июль</td>
              <td style={styles.td}>Летний пик (пляж, спорт)</td>
              <td style={styles.td}>Купальники, спорт, детские игрушки</td>
              <td style={styles.tdAccent}>1 мая</td>
            </tr>
            <tr>
              <td style={styles.td}>Август–сентябрь</td>
              <td style={styles.td}>Школьный сезон «к школе»</td>
              <td style={styles.td}>Рюкзаки, канцтовары, одежда, электроника</td>
              <td style={styles.tdAccent}>1 июля</td>
            </tr>
            <tr>
              <td style={styles.td}>11 ноября</td>
              <td style={styles.td}>11.11 — крупнейшая распродажа года</td>
              <td style={styles.td}>Все категории</td>
              <td style={styles.tdAccent}>1 октября</td>
            </tr>
            <tr>
              <td style={styles.td}>28 ноября</td>
              <td style={styles.td}>Чёрная пятница 2027</td>
              <td style={styles.td}>Все категории</td>
              <td style={styles.tdAccent}>1 октября</td>
            </tr>
            <tr>
              <td style={styles.td}>Декабрь</td>
              <td style={styles.td}>Предновогодний пик</td>
              <td style={styles.td}>Подарки, игрушки, украшения, одежда</td>
              <td style={styles.tdAccent}>1 ноября</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>I квартал 2027: февраль — главная точка роста</h2>

        <h3 style={styles.h3}>Январь: не спать после Нового года</h3>
        <p style={styles.p}>
          Первые 10 дней января — остаточный спрос на подарки и активная ликвидация новогодних
          остатков. С 11 января трафик падает на 25–40% в большинстве категорий. Это лучшее
          время для обновления карточек: алгоритм переиндексирует их к февральским пикам.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Снижайте цены на нераспроданные сезонные остатки до 15 января</li>
          <li style={styles.li}>Обновляйте фото под «зимнюю» эстетику — она работает до февраля</li>
          <li style={styles.li}>Загружайте карточки с ключами «14 февраля», «подарок любимой» и «23 февраля» уже с 10–15 января</li>
        </ul>

        <h3 style={styles.h3}>Февраль–март: самый конкурентный месяц</h3>
        <p style={styles.p}>
          14 февраля, 23 февраля и 8 марта идут подряд. Для категорий косметики, украшений и
          подарков это 45-дневный марафон с пиком 5–8 марта. Один наш клиент (продаёт уходовую
          косметику) зафиксировал в марте 2026 года 38% годовой выручки — за один месяц.
        </p>
        <p style={styles.p}>
          Ключевой ошибкой здесь является поздний завоз стока. WB принимает поставки с очередью 3–7
          дней в начале марта — если отправить товар 1 марта, он ляжет на полку уже после 8-го.
          Завозить нужно до 20 февраля.
        </p>

        <h2 style={styles.h2}>II квартал 2027: дачный сезон и летний старт</h2>
        <p style={styles.p}>
          Апрель — провал почти для всех категорий, кроме садового инвентаря и весенней одежды.
          Используйте его для SEO-обновлений и подготовки к майским праздникам.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>1–9 мая</strong> — пик для мангалов, садовых инструментов, пикникового инвентаря,
            летней одежды. Поставку надо завезти до 10 апреля.
          </li>
          <li style={styles.li}>
            <strong>Июнь</strong> — «День защиты детей» (1 июня) даёт всплеск для детских игрушек.
            Небольшой, но предсказуемый: +20–30% к среднесуточным продажам.
          </li>
          <li style={styles.li}>
            <strong>Июнь–июль</strong> — пляжная и спортивная одежда, туристическое снаряжение.
            Категория детских товаров растёт весь июнь.
          </li>
        </ul>
        <p style={styles.p}>
          Для большинства товаров июль — самый тихий месяц. Это окно для обновления карточек,
          A/B-тестов главного фото и накопления отзывов перед осенним пиком.
        </p>

        <h2 style={styles.h2}>III квартал 2027: «к школе» — один из самых денежных сезонов</h2>

        <h3 style={styles.h3}>Август: школьный ажиотаж</h3>
        <p style={styles.p}>
          Сезон «к школе» начинается уже в конце июля и достигает пика 10–25 августа.
          В 2026 году оборот категории «Школьные принадлежности» на WB за август превысил
          июльский в 4.1 раза. Категории-лидеры: рюкзаки, канцтовары, форма, обувь, ноутбуки.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Ключи «к школе», «1 сентября», «школьный рюкзак 2027» начинают работать с 15 июля</li>
          <li style={styles.li}>Завоз под школьный пик — до 20 июля</li>
          <li style={styles.li}>Фото в school-стилистике (ребёнок с рюкзаком, рабочее место) выигрывает у предметки</li>
        </ul>

        <h3 style={styles.h3}>Сентябрь: осенняя мода и возврат к рабочей рутине</h3>
        <p style={styles.p}>
          После 1 сентября школьный пик угасает, но начинается пик осенней одежды.
          Куртки, ботинки, свитеры — спрос растёт с 5 сентября и держится до конца октября.
          Начинайте готовить карточки в осенней цветовой гамме с 15 августа.
        </p>

        <h2 style={styles.h2}>IV квартал 2027: главные деньги года</h2>

        <h3 style={styles.h3}>11.11 — «день одиночек»</h3>
        <p style={styles.p}>
          11 ноября — крупнейшая распродажа на российских маркетплейсах. В 2026 году суммарный
          оборот WB и Ozon за неделю вокруг 11.11 составил около 30% от октябрьского месячного
          показателя. Участвовать надо почти во всех категориях — WB поднимает в поиске карточки
          с активными акциями.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Рассчитайте цену безубытка ещё в сентябре — стандартный дисконт на 11.11 составляет 20–35%</li>
          <li style={styles.li}>Обновите главное фото под «распродажный» стиль: цена перечёркнутая, плашка «−30%»</li>
          <li style={styles.li}>Завезите запас на 3-кратный среднедневной объём: пик держится 3–5 дней</li>
          <li style={styles.li}>Не участвуйте в 11.11 товарами с маржой ниже 15% — уйдёте в минус на логистике возвратов</li>
        </ul>

        <h3 style={styles.h3}>Чёрная пятница 2027 — 28 ноября</h3>
        <p style={styles.p}>
          Чёрная пятница в 2027 году — 28 ноября. WB и Ozon традиционно запускают акцию за неделю
          до официальной даты, то есть с 21 ноября. Это второй по масштабу пик после 11.11,
          но аудитория к нему уже «подогрета» — покупатели готовы тратить больше средний чек.
        </p>
        <p style={styles.p}>
          Если 11.11 — про объём, то ЧП — про средний чек. Хорошо работают мультипаки и наборы.
        </p>

        <h3 style={styles.h3}>Декабрь: предновогодний марафон</h3>
        <p style={styles.p}>
          Декабрь делится на два окна: 1–15 декабря (умеренный рост) и 16–28 декабря (ажиотаж).
          После 25 декабря трафик падает: покупатели перестают заказывать, опасаясь, что заказ
          не успеет придти до Нового года. В 2026 году суммарные продажи на WB за декабрь превысили
          суммарные продажи за март и апрель вместе взятые.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Завоз под декабрь — до 20 ноября (после 25-го очереди приёмки критические)</li>
          <li style={styles.li}>Добавьте ключи «подарок на Новый год», «новогодний набор» с 1 ноября</li>
          <li style={styles.li}>Оформите карточки в новогодних цветах (красный, золото, ель) — это реально поднимает CTR на 15–25% в декабре</li>
          <li style={styles.li}>После 20 декабря снижайте ставки — конкуренты уже отгрузились, ставки в рекламе падают, органика работает лучше</li>
        </ul>

        <h2 style={styles.h2}>Когда и что обновлять перед каждым пиком</h2>
        <p style={styles.p}>
          Универсальный план подготовки к любому пику продаж:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>За сколько дней до пика</th>
              <th style={styles.th}>Что делать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>45 дней</td>
              <td style={styles.td}>Анализ ниши конкурентов, планирование SKU и бюджета</td>
            </tr>
            <tr>
              <td style={styles.td}>30–35 дней</td>
              <td style={styles.tdAccent}>
                <strong>Обновить фото и главный слайд</strong> под сезонную эстетику — алгоритм успеет проиндексировать
              </td>
            </tr>
            <tr>
              <td style={styles.td}>28 дней</td>
              <td style={styles.td}>Отправить поставку на склад WB/Ozon с запасом на 3-кратный пиковый спрос</td>
            </tr>
            <tr>
              <td style={styles.td}>21 день</td>
              <td style={styles.tdAccent}>
                <strong>SEO-обновление</strong>: добавить ключи пика в заголовок, характеристики и описание
              </td>
            </tr>
            <tr>
              <td style={styles.td}>14 дней</td>
              <td style={styles.td}>Включить рекламные кампании, поднять ставки по сезонным ключам</td>
            </tr>
            <tr>
              <td style={styles.td}>7 дней</td>
              <td style={styles.td}>Финальная проверка стока, выставить акционную цену, активировать участие в промоакции WB/Ozon</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Чек-лист: 14 шагов планирования на год</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Выписать топ-5 пиков, релевантных вашим категориям</li>
          <li style={styles.li}>Для каждого пика рассчитать цену безубытка с учётом возможной скидки 20–35%</li>
          <li style={styles.li}>Определить сток под каждый пик (средние продажи за день × 3 дня пика × 1.5 буфер)</li>
          <li style={styles.li}>Поставить напоминания «отправить поставку» за 28 дней до каждого пика</li>
          <li style={styles.li}>Поставить напоминания «обновить фото» за 35 дней до каждого пика</li>
          <li style={styles.li}>Создать шаблоны сезонных главных слайдов заранее (8 Марта, 23 февраля, Новый год, 11.11)</li>
          <li style={styles.li}>Добавить сезонные ключи в пул ключевых слов карточки минимум за 21 день</li>
          <li style={styles.li}>Запланировать бюджет рекламы на каждый пик отдельной строкой</li>
          <li style={styles.li}>Проверить конкурентов за 14 дней до пика — изменение их цены сигнализирует о готовности к акции</li>
          <li style={styles.li}>После каждого пика проводить разбор: выручка план/факт, ДРР рекламы, процент выкупа</li>
          <li style={styles.li}>Фиксировать «мёртвые» месяцы (февраль до 14-го, апрель, июль) — использовать для обновления карточек</li>
          <li style={styles.li}>Не забыть про региональные пики: 9 мая для товаров с патриотикой, 1 сентября для школьных</li>
          <li style={styles.li}>Держать страховой запас стока на 7 дней продаж вне зависимости от сезона</li>
          <li style={styles.li}>Вести таблицу: пик — дата подготовки — ответственный — статус (сделано / нет)</li>
        </ul>

        <h2 style={styles.h2}>Как автоматизировать сезонное обновление фото</h2>
        <p style={styles.p}>
          Самое трудоёмкое — переоформить карточки под каждый сезон. Студия берёт за переопределение
          фона 3 000–8 000 ₽ за товар. При 30 активных артикулах это 90 000–240 000 ₽ только на
          сезонные обновления — без учёта потерянного времени.
        </p>
        <p style={styles.p}>
          AI-генерация позволяет сделать то же самое за 10–15 минут и ~200 ₽ за карточку.
          Загружаете исходное фото товара — получаете вариант с новогодними ёлками, весенними
          цветами или летней уличной сценой. <Link href="/app" style={{ color: "#7c3aed" }}>Попробуйте в Aiviso</Link> —
          первые 13 кредитов бесплатно.
        </p>
        <p style={styles.p}>
          Один наш клиент в категории «Текстиль для дома» перестал нанимать фотографа
          под каждый сезон. Результат: экономия 180 000 ₽/год и скорость обновления
          с 2 недель до 1 дня.
        </p>

        <div
          style={{
            marginTop: 48,
            padding: "20px 24px",
            background: "#f5f3ff",
            border: "1px solid #ddd6fe",
            borderRadius: 16,
          }}
        >
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Подготовьте карточки к пикам 2027 прямо сейчас.</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>
              Загрузите фото товара в Aiviso
            </Link>{" "}
            — AI сгенерирует сезонные варианты за 2 минуты. 13 кредитов на старте бесплатно.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li>
            <Link href="/blog/mediaplan-dlya-marketpleysa" style={{ color: "#7c3aed" }}>
              Медиаплан для маркетплейса: как планировать продвижение на год вперёд
            </Link>
          </li>
          <li>
            <Link href="/blog/sezonnye-tovary-kalendar-2026" style={{ color: "#7c3aed" }}>
              Сезонные товары: когда заходить и как готовить карточки
            </Link>
          </li>
          <li>
            <Link href="/blog" style={{ color: "#7c3aed" }}>
              Все статьи блога Aiviso для селлеров
            </Link>
          </li>
          <li>
            <Link href="/" style={{ color: "#7c3aed" }}>
              Aiviso — AI-генерация фото товара для маркетплейсов
            </Link>
          </li>
        </ul>
      </article>
    </>
  );
}
