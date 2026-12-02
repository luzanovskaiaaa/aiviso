import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Как планировать закупки для маркетплейса: расчёт 2026 — Aiviso",
  description:
    "Формула страхового запаса, квартальный план закупок, сезонные коэффициенты для Wildberries и Ozon. Чек-лист из 16 пунктов и кейс: экономия 48 000 ₽ на заморозке стока.",
  keywords: [
    "планирование закупок wildberries",
    "расчёт страхового запаса маркетплейс",
    "как планировать закупки ozon",
    "страховой запас wb",
    "квартальный план закупок",
    "управление запасами маркетплейс",
    "out of stock wildberries",
    "оборачиваемость товара wb",
    "закупки для маркетплейса 2026",
  ],
  alternates: { canonical: "/blog/planirovanie-zakupok-marketpleys-2026" },
  openGraph: {
    title: "Как планировать закупки для маркетплейса: квартальный план 2026",
    description:
      "Формула страхового запаса, сезонные коэффициенты и чек-лист из 16 пунктов. Кейс: как правильный расчёт сэкономил 48 000 ₽ на хранении.",
    url: "/blog/planirovanie-zakupok-marketpleys-2026",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Как планировать закупки для маркетплейса: квартальный план и расчёт страхового запаса 2026",
  description:
    "Формула страхового запаса, квартальный план закупок, сезонные коэффициенты для Wildberries и Ozon. Кейс: экономия 48 000 ₽ на заморозке стока.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/planirovanie-zakupok-marketpleys-2026",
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
      name: "Планирование закупок для маркетплейса",
      item: "https://aiviso.ru/blog/planirovanie-zakupok-marketpleys-2026",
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

export default function PlanirovanieZakupok() {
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
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
            Главная
          </Link>{" "}
          →{" "}
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>
            Блог
          </Link>{" "}
          → <span style={{ color: "#1f2937" }}>Планирование закупок</span>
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
          Как планировать закупки для маркетплейса: квартальный план и расчёт страхового запаса
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>
          Обновлено 2 декабря 2026 · Aiviso
        </p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Половина продавцов на WB и Ozon планируют закупки «на глаз» — заказывают то, что
          кончалось в прошлый раз. В результате одни артикулы месяцами занимают склад, другие
          уходят в out-of-stock в самый горячий момент. Разбираем, как считать объём и сроки
          закупки по данным, а не по ощущениям.
        </p>

        <h2 style={styles.h2}>Почему закупки наугад стоят денег</h2>
        <p style={styles.p}>
          Wildberries берёт за хранение от 0,07 ₽ за единицу в сутки, Ozon — от 0,04 ₽ при
          нормальном остатке и до 0,14 ₽ за сверхнормативные позиции. Звучит немного, но при
          500 единицах неликвида за квартал это 3 000–21 000 ₽ только на хранении.
        </p>
        <p style={styles.p}>
          Обратная сторона — out-of-stock. Один из наших клиентов в категории «Товары для дома»
          ушёл в ноль запасов на три дня в период октябрьских распродаж. За это время карточка
          с 12-го места упала на 68-е — и вернуть позиции стоило двух недель и дополнительных
          25 000 ₽ на рекламу.
        </p>
        <p style={styles.p}>
          Корень обеих проблем один: нет системного расчёта. Добавим его.
        </p>

        <h2 style={styles.h2}>Три числа, которые нужно знать перед каждой закупкой</h2>

        <h3 style={styles.h3}>1. Среднедневные продажи (ADU)</h3>
        <p style={styles.p}>
          Average Daily Units — сколько единиц товара уходит в день в среднем за последние
          30–60 дней. Смотрите в аналитике WB (раздел «Продажи» → выгрузка по дням) или
          в личном кабинете Ozon (Аналитика → Товары → Продажи по дням).
        </p>
        <p style={styles.p}>
          Формула простая: <strong>ADU = Продажи за период ÷ Количество дней</strong>.
        </p>
        <p style={styles.p}>
          Если за ноябрь (30 дней) ушло 240 единиц, ADU = 8 единиц в день. Важный момент:
          учитывайте только дни, когда товар был в наличии. Если 5 дней был out-of-stock,
          считайте по 25 дням, а не 30 — иначе занизите реальный спрос.
        </p>

        <h3 style={styles.h3}>2. Срок поставки (Lead Time)</h3>
        <p style={styles.p}>
          Сколько дней проходит от момента заказа поставщику до появления товара на складе
          маркетплейса в статусе «доступен к продаже». Включает:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Производство или отгрузку у поставщика (1–21 день для российских, 25–45 дней для китайских)</li>
          <li style={styles.li}>Доставку до вашего склада (1–5 дней)</li>
          <li style={styles.li}>Вашу приёмку и упаковку (1–3 дня)</li>
          <li style={styles.li}>Транспортировку до склада WB/Ozon и приёмку (3–10 дней)</li>
        </ul>
        <p style={styles.p}>
          Например, у производителя в Москве с доставкой «Деловые Линии» до склада WB Коледино
          обычно выходит 10–14 дней. С поставщиком из Иваново и поставкой по FBO — 7–10 дней.
        </p>

        <h3 style={styles.h3}>3. Страховой запас (Safety Stock)</h3>
        <p style={styles.p}>
          Буфер на случай задержки поставки, всплеска спроса или ошибки в расчётах. Стандартная
          формула:
        </p>
        <div
          style={{
            margin: "16px 0",
            padding: "16px 20px",
            background: "#f5f3ff",
            border: "1px solid #ddd6fe",
            borderRadius: 12,
            fontFamily: "monospace",
            fontSize: 15,
            color: "#5b21b6",
          }}
        >
          Страховой запас = ADU × (Максимальный Lead Time − Средний Lead Time)
        </div>
        <p style={styles.p}>
          Если ADU = 8, обычная поставка идёт 10 дней, но в худшем случае может идти 16 дней —
          страховой запас = 8 × (16 − 10) = <strong>48 единиц</strong>.
        </p>

        <h2 style={styles.h2}>Формула точки повторного заказа</h2>
        <p style={styles.p}>
          Точка повторного заказа (Reorder Point, ROP) — остаток, при котором нужно размещать
          следующий заказ поставщику, чтобы не уйти в out-of-stock:
        </p>
        <div
          style={{
            margin: "16px 0",
            padding: "16px 20px",
            background: "#f5f3ff",
            border: "1px solid #ddd6fe",
            borderRadius: 12,
            fontFamily: "monospace",
            fontSize: 15,
            color: "#5b21b6",
          }}
        >
          ROP = ADU × Средний Lead Time + Страховой запас
        </div>
        <p style={styles.p}>
          Для примера выше: ROP = 8 × 10 + 48 = <strong>128 единиц</strong>. Как только
          остаток на складе WB опускается до 128 штук — размещаете заказ.
        </p>
        <p style={styles.p}>
          Остатки в реальном времени смотрите в WB Seller (раздел «Товары» → «Остатки»
          по складам) или через API — многие продавцы выгружают их в Google Sheets с обновлением
          раз в час через MPStats или Sellmonitor.
        </p>

        <h2 style={styles.h2}>Расчёт объёма квартальной закупки</h2>
        <p style={styles.p}>
          Формула для объёма закупки на квартал (90 дней) с учётом сезонности:
        </p>
        <div
          style={{
            margin: "16px 0",
            padding: "16px 20px",
            background: "#f5f3ff",
            border: "1px solid #ddd6fe",
            borderRadius: 12,
            fontFamily: "monospace",
            fontSize: 15,
            color: "#5b21b6",
          }}
        >
          Объём = ADU × 90 × Сезонный коэффициент + Страховой запас − Текущий остаток
        </div>

        <h3 style={styles.h3}>Сезонные коэффициенты по месяцам</h3>
        <p style={styles.p}>
          Ниже — средние коэффициенты по массмаркету. Для конкретной категории уточняйте
          в MPStats или по собственной истории продаж:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Месяц</th>
              <th style={styles.th}>Коэффициент</th>
              <th style={styles.th}>Комментарий</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Январь", "0.7", "Спад после НГ"],
              ["Февраль", "0.85", "14 февраля поднимает"],
              ["Март", "1.3", "8 марта — пик для косметики, одежды"],
              ["Апрель–Май", "1.1", "Стабильный рост"],
              ["Июнь–Август", "0.9", "Летний спад в массмаркете"],
              ["Сентябрь", "1.1", "Начало сезона"],
              ["Октябрь", "1.4", "Распродажи 10/10, 11/11 на носу"],
              ["Ноябрь", "1.8", "11.11, Чёрная пятница"],
              ["Декабрь", "1.6", "Новый год, подарки"],
            ].map(([m, k, c]) => (
              <tr key={m}>
                <td style={styles.td}>{m}</td>
                <td style={k === "1.8" || k === "1.6" ? styles.tdAccent : styles.td}>
                  <strong>{k}</strong>
                </td>
                <td style={styles.td}>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={styles.p}>
          Пример: ADU = 8, закупаете на октябрь–декабрь (сезонный коэффициент берём 1.6 как
          среднее), страховой запас 48, текущий остаток 60 единиц:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Объём = 8 × 90 × 1.6 + 48 − 60 = 1152 + 48 − 60 = <strong>1 140 единиц</strong></li>
        </ul>

        <h2 style={styles.h2}>Как распределить закупку по поставкам</h2>
        <p style={styles.p}>
          Закидывать весь квартальный объём одной поставкой — плохая идея по двум причинам:
          высокий риск заморозки денег в неликвиде и платное сверхнормативное хранение на WB.
          Оптимальная стратегия — 2–3 поставки с интервалом.
        </p>
        <p style={styles.p}>
          Схема для поставщика с Lead Time 10 дней и ADU = 8:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Поставка 1 (сейчас):</strong> 400 единиц — хватит примерно на 50 дней</li>
          <li style={styles.li}><strong>Поставка 2 (через 35–38 дней, когда остаток упадёт до ROP):</strong> ещё 400 единиц</li>
          <li style={styles.li}><strong>Поставка 3 (при необходимости):</strong> корректировка по факту продаж</li>
        </ul>
        <p style={styles.p}>
          Преимущество: вы не замораживаете деньги и платите за хранение только за реально
          нужный объём. Если в октябре вдруг вышел конкурент с демпингом и ADU упал с 8 до 5 —
          третью поставку урезаете или откладываете.
        </p>

        <h2 style={styles.h2}>Кейс: как правильный расчёт сэкономил 48 000 ₽</h2>
        <p style={styles.p}>
          Продавец в категории «Постельное бельё» с оборотом ~600 000 ₽/мес ежеквартально
          заказывал «на глаз» — обычно 1 500–2 000 единиц, исходя из того, сколько заказали
          в прошлый раз.
        </p>
        <p style={styles.p}>
          После внедрения расчёта по формуле выяснилось:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>ADU за последние 60 дней — 11 единиц (не 15, как казалось интуитивно)</li>
          <li style={styles.li}>Реальный Lead Time — 12 дней (не 7, как думал продавец — он забывал про приёмку WB)</li>
          <li style={styles.li}>Страховой запас — 44 единицы</li>
          <li style={styles.li}>ROP — 11 × 12 + 44 = 176 единиц</li>
          <li style={styles.li}>Квартальный объём = 11 × 90 × 1.0 (не сезон) + 44 − 310 (текущий остаток) = 724 единицы</li>
        </ul>
        <p style={styles.p}>
          Вместо привычных 1 500 единиц закупили 750. Высвободили 56 000 ₽ оборотки. Платёж
          за хранение за квартал упал с 14 500 ₽ до 6 300 ₽ — экономия 8 200 ₽ только на
          хранении. При этом out-of-stock не было ни разу: ROP отслеживался через простую таблицу
          с ежедневным обновлением. Всего за квартал суммарный эффект от правильного планирования
          составил <strong>около 48 000 ₽</strong> (хранение + разморозка оборотки).
        </p>

        <h2 style={styles.h2}>Инструменты для планирования закупок</h2>

        <h3 style={styles.h3}>Бесплатные</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>Google Sheets + API WB/Ozon.</strong> Выгружаете остатки и продажи через API
            в таблицу, считаете ADU автоматически. Единоразовая настройка 2–4 часа, потом
            работает само.
          </li>
          <li style={styles.li}>
            <strong>Личный кабинет WB, раздел «Аналитика».</strong> График продаж по артикулам
            за произвольный период — достаточно для расчёта ADU вручную.
          </li>
          <li style={styles.li}>
            <strong>Ozon Seller, раздел «Аналитика → Товары».</strong> Аналогичный отчёт,
            плюс там есть встроенная метрика оборачиваемости.
          </li>
        </ul>

        <h3 style={styles.h3}>Платные сервисы</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>MPStats (от 5 900 ₽/мес).</strong> Прогноз продаж по артикулу с учётом
            сезонности и истории. Есть модуль планирования поставок.
          </li>
          <li style={styles.li}>
            <strong>Sellmonitor (от 3 500 ₽/мес).</strong> Алерты на out-of-stock, сравнение
            остатков конкурентов, история позиций.
          </li>
          <li style={styles.li}>
            <strong>WB Fin (от 2 000 ₽/мес).</strong> Финансовая аналитика + управление
            остатками и точками заказа. Удобно для небольших каталогов.
          </li>
        </ul>

        <h2 style={styles.h2}>Чек-лист планирования закупки: 16 пунктов</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Выгрузил продажи за последние 30–60 дней по каждому артикулу</li>
          <li style={styles.li}>Исключил дни out-of-stock из расчёта ADU</li>
          <li style={styles.li}>Рассчитал ADU для каждой SKU</li>
          <li style={styles.li}>Уточнил реальный Lead Time у поставщика (не оптимистичный, а с буфером)</li>
          <li style={styles.li}>Учёл время приёмки на складе WB/Ozon (обычно 3–7 дней)</li>
          <li style={styles.li}>Рассчитал страховой запас по формуле</li>
          <li style={styles.li}>Определил ROP для каждого артикула</li>
          <li style={styles.li}>Проверил текущие остатки на всех складах</li>
          <li style={styles.li}>Применил сезонный коэффициент на планируемый период</li>
          <li style={styles.li}>Рассчитал объём закупки с учётом текущего остатка</li>
          <li style={styles.li}>Разбил квартальный объём на 2–3 поставки</li>
          <li style={styles.li}>Проверил, не превышает ли первая поставка нормы хранения WB/Ozon</li>
          <li style={styles.li}>Согласовал MOQ с поставщиком — иногда минимальная партия выше расчётной</li>
          <li style={styles.li}>Заложил 10–15% на брак и пересорт при приёмке</li>
          <li style={styles.li}>Поставил напоминание на дату следующего заказа (ROP − Lead Time дней)</li>
          <li style={styles.li}>Настроил алерт в MPStats или Google Sheets при падении остатка до ROP</li>
        </ul>

        <h2 style={styles.h2}>Частые ошибки при планировании</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>ADU по всему периоду без исключения out-of-stock.</strong> Если товар трижды
            уходил в ноль, реальный спрос занижен — будете снова закупать мало.
          </li>
          <li style={styles.li}>
            <strong>Не учитывать Lead Time до склада маркетплейса.</strong> Поставщик отгрузил —
            но до склада WB товар едет ещё 5 дней, плюс 3 дня приёмки. Итого +8 дней, которые
            многие забывают.
          </li>
          <li style={styles.li}>
            <strong>Одинаковый страховой запас для всех SKU.</strong> Для топовых артикулов
            (90% выручки) страховой запас должен быть выше. Аутсайдерам достаточно минимального.
          </li>
          <li style={styles.li}>
            <strong>Не обновлять ADU перед закупкой.</strong> Данные трёхмесячной давности — не
            данные. Перед каждой закупкой пересчитывайте по свежему периоду.
          </li>
          <li style={styles.li}>
            <strong>Игнорировать предстоящие акции.</strong> Если через 3 недели вы участвуете
            в акции «11.11» или «Летняя распродажа», ADU на этот период будет в 1.5–3 раза выше
            обычного — закладывайте это в расчёт.
          </li>
        </ul>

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
            <strong>Хотите карточки которые продают даже в несезон?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>
              Попробуйте Aiviso
            </Link>{" "}
            — AI-генерация фото для маркетплейсов за 2 минуты вместо недели в студии. Первые
            13 кредитов бесплатно.{" "}
            <Link href="/" style={{ color: "#7c3aed", textDecoration: "underline" }}>
              Узнайте подробнее о сервисе.
            </Link>
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>
          Читайте также:
        </h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/upravlenie-ostatkami-wb-ozon" style={{ color: "#7c3aed" }}>
              Управление остатками на WB и Ozon: как не уйти в out-of-stock
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/unit-ekonomika-marketpleis" style={{ color: "#7c3aed" }}>
              Юнит-экономика для маркетплейса: формула и типичные ошибки
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/sezonnye-tovary-kalendar-2026" style={{ color: "#7c3aed" }}>
              Сезонные товары: календарь продаж 2026
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog" style={{ color: "#7c3aed" }}>
              Все статьи блога Aiviso
            </Link>
          </li>
        </ul>
      </article>
    </>
  );
}
