import type { Metadata } from "next";
import Link from "next/link";

const SLUG = "novogodnie-kanikuly-marketpleys-2027";
const TITLE = "Новогодние каникулы на маркетплейсе: что сделать до 31 декабря";

export const metadata: Metadata = {
  title: "Новогодние каникулы на WB и Ozon: план селлера — Aiviso",
  description:
    "Как пройти 31 декабря — 10 января на Wildberries и Ozon без потерь: остатки, цены, реклама, обращения и фото. Чек-лист из 16 пунктов и график по дням.",
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: "Новогодние каникулы на WB и Ozon: план селлера",
    description: "Остатки, цены, реклама, поддержка и фото на время праздников. Чек-лист из 16 пунктов и график по дням.",
    url: `/blog/${SLUG}`,
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "новогодние каникулы маркетплейс",
    "продажи на wildberries в январе",
    "праздники селлер wb ozon",
    "что делать селлеру на каникулах",
    "остатки перед новым годом",
    "реклама на wildberries в праздники",
    "чек-лист селлера",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description:
    "План подготовки селлера Wildberries и Ozon к новогодним каникулам: остатки, цены, реклама, поддержка, фото.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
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
    { "@type": "ListItem", position: 3, name: "Новогодние каникулы на маркетплейсе", item: `https://aiviso.ru/blog/${SLUG}` },
  ],
};

const styles = {
  h2: { fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", margin: "44px 0 12px", lineHeight: 1.25, color: "#14171F" } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 700, margin: "24px 0 8px", color: "#1f2937" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
  link: { color: "#7c3aed", textDecoration: "underline" } as React.CSSProperties,
};

export default function NovogodnieKanikuly() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 80px", fontFamily: "system-ui, -apple-system, sans-serif", color: "#374151", lineHeight: 1.75, fontSize: 16 }}>
        <nav aria-label="Хлебные крошки" style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Главная</Link>
          {" → "}
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Блог</Link>
          {" → "}
          <span style={{ color: "#1f2937" }}>Новогодние каникулы</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15, color: "#14171F" }}>
          Новогодние каникулы на маркетплейсе: что сделать до 31 декабря
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 23 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Маркетплейсы не закрываются на праздники, а вот склады, поддержка и вы сами уходите в режим «на минимуме».
          Те, кто настроил остатки, цены и рекламу заранее, спокойно проходят 10 дней. Остальные возвращаются 11 января
          к пустым полкам, сгоревшему бюджету и пачке необработанных обращений.
        </p>

        <h2 style={styles.h2}>Что реально происходит с продажами в каникулы</h2>
        <p style={styles.p}>
          Картина по дням неровная. До 28–29 декабря идёт пик подарочного спроса. С 30 декабря по 2 января заказы
          проседают: покупатели заняты столом, а не корзиной. С 3 по 8 января спрос возвращается, причём часто
          с «подарочными» деньгами и желанием потратить их на себя. Именно в эти дни карточки с устаревшими фото
          и пустыми остатками теряют больше всего.
        </p>
        <p style={styles.p}>
          Ориентир для планирования: в обычный будний день возьмите ваши продажи за последние 4 недели. В период
          3–8 января закладывайте 60–90% от этого уровня, 30 декабря — 2 января — 40–60%. Точные цифры зависят от
          категории, поэтому сверьтесь со своей статистикой за прошлый год в личном кабинете.
        </p>

        <h2 style={styles.h2}>График подготовки по дням</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Дата</th>
              <th style={styles.th}>Что делаем</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>23–25 декабря</td>
              <td style={styles.td}>Считаем остатки на 14 дней вперёд, догружаем поставки, обновляем главные фото</td>
            </tr>
            <tr>
              <td style={styles.td}>26–28 декабря</td>
              <td style={styles.td}>Цены, акции, лимиты рекламных кампаний, ответы на накопившиеся вопросы и отзывы</td>
            </tr>
            <tr>
              <td style={styles.tdAccent}>29–30 декабря</td>
              <td style={styles.tdAccent}>Финальная проверка: остатки, баланс рекламы, шаблоны ответов, дежурный на связи</td>
            </tr>
            <tr>
              <td style={styles.td}>31 декабря — 2 января</td>
              <td style={styles.td}>Минимум: один просмотр в день (10 минут) — остатки и заказы с аномалиями</td>
            </tr>
            <tr>
              <td style={styles.td}>3–8 января</td>
              <td style={styles.td}>Ловим возвращающийся спрос: цены, реклама, поставки на склад</td>
            </tr>
            <tr>
              <td style={styles.td}>9–10 января</td>
              <td style={styles.td}>Разбор итогов, возвраты, план на январь</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Остатки: самое дорогое место для ошибки</h2>
        <p style={styles.p}>
          Нулевой остаток на несколько дней — это не только потерянные заказы, но и просевшие позиции в поиске.
          Алгоритмы маркетплейсов наказывают за отсутствие товара, а восстановление занимает недели, а не дни.
          Подробнее о механике писали в статье про{" "}
          <Link href="/blog/upravlenie-ostatkami-wb-ozon" style={styles.link}>управление остатками</Link>.
        </p>
        <h3 style={styles.h3}>Как посчитать запас на каникулы</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Возьмите среднесуточные продажи за 4 недели по каждому артикулу.</li>
          <li style={styles.li}>Умножьте на 14 дней и на коэффициент 0,8 для периода 30 декабря — 2 января и 1,0 для остальных дней.</li>
          <li style={styles.li}>Прибавьте 20% страхового запаса, если поставка после праздников не гарантирована по срокам.</li>
          <li style={styles.li}>Сравните с тем, что лежит на складе и в пути. Разницу догружайте до 25–26 декабря.</li>
        </ul>
        <p style={styles.p}>
          Пример расчёта: артикул продаётся по 12 штук в день. Запас на 14 дней при коэффициенте 1,0 — 168 штук,
          плюс 20% страховки — около 200. Если на складе 90, а в пути 40, не хватает примерно 70 штук. Это и есть
          объём, который нужно успеть отгрузить.
        </p>
        <h3 style={styles.h3}>Что делать, если успеть не получилось</h3>
        <p style={styles.p}>
          Лучше поднять цену на 8–12% на дефицитных артикулах, чем уйти в ноль: продажи замедлятся, остаток
          растянется на весь период, а маржа вырастет. Это рабочая замена нулевому остатку.
        </p>

        <h2 style={styles.h2}>Цены и акции</h2>
        <p style={styles.p}>
          Маркетплейсы любят запускать праздничные акции, а автоматические скидки по умолчанию могут съесть маржу.
          До ухода на каникулы откройте раздел акций и проверьте, в каких вы участвуете. Если цена в акции ниже
          безубыточной, откажитесь. Формулу минимальной цены разбирали в статье про{" "}
          <Link href="/blog/aktsii-wb-ozon" style={styles.link}>акции на WB и Ozon</Link>.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Проверьте, что цена после скидки маркетплейса не опускается ниже себестоимости с логистикой и комиссией.</li>
          <li style={styles.li}>Уберите автоподключение к акциям, если оно включено.</li>
          <li style={styles.li}>Для подарочных наборов оставьте цену без скидки: сильный подарочный кадр продаёт без неё.</li>
        </ul>

        <h2 style={styles.h2}>Реклама: ставим лимиты, а не выключаем</h2>
        <p style={styles.p}>
          Самая частая ошибка — оставить кампании работать без присмотра на 10 дней. Вторая по частоте — выключить
          всё и потерять позиции. Рабочий вариант посередине:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Выставьте дневной лимит бюджета на каждую кампанию: не больше 120% от обычного расхода.</li>
          <li style={styles.li}>Пополните баланс на 5–7 дней вперёд, чтобы кампании не остановились из-за нуля.</li>
          <li style={styles.li}>Отключите кампании по артикулам с остатком меньше чем на 5 дней продаж.</li>
          <li style={styles.li}>Для 30 декабря — 2 января снизьте ставки на 20–30%: конверсия в эти дни ниже, а клики стоят столько же.</li>
          <li style={styles.li}>3 января проверьте ДРР и верните ставки к обычному уровню.</li>
        </ul>
        <p style={styles.p}>
          Как считать допустимую долю рекламы, мы писали в материале про{" "}
          <Link href="/blog/drr-reklamy-wb-ozon" style={styles.link}>ДРР на WB и Ozon</Link>.
        </p>

        <h2 style={styles.h2}>Фото: что обновить до 25 декабря, а что оставить на январь</h2>
        <p style={styles.p}>
          В праздничный период карточка работает на ощущении подарка. Замена главного фото на новогоднюю сцену
          даёт заметный рост кликабельности, но только если успеть до пика. После 28 декабря новое фото уже не
          наберёт статистику вовремя.
        </p>
        <h3 style={styles.h3}>До 25 декабря</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Главное фото: для подарочных категорий добавьте праздничный фон или упаковку-подарок.</li>
          <li style={styles.li}>Второй слайд: «кому подарить» или «что входит в набор».</li>
          <li style={styles.li}>Проверьте, что новый кадр читается на смартфоне в миниатюре: основная часть покупок идёт с телефона.</li>
        </ul>
        <h3 style={styles.h3}>В январе</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Уберите новогодний декор с 9–10 января: в середине месяца «ёлочные» карточки выглядят устаревшими.</li>
          <li style={styles.li}>Переключитесь на нейтральные или «январские» сцены: порядок, спорт, уют, тёплая одежда.</li>
        </ul>
        <p style={styles.p}>
          Сделать подарочные кадры без студии можно в{" "}
          <Link href="/app" style={styles.link}>Aiviso</Link>: загружаете предметное фото, выбираете сцену и за пару
          минут получаете варианты в формате 900 × 1200. Подробнее о подарочных сюжетах — в статье про{" "}
          <Link href="/blog/podarochnye-nabory-novyy-god" style={styles.link}>подарочные наборы к Новому году</Link>.
        </p>

        <h2 style={styles.h2}>Поддержка, вопросы и отзывы</h2>
        <p style={styles.p}>
          Поддержка маркетплейсов в праздники отвечает медленнее, а покупатели продолжают писать. Оценка продавца
          зависит и от скорости ответов. Договоритесь с собой или с помощником: один человек раз в день, утром,
          10–15 минут просматривает вопросы и отзывы.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Подготовьте 5–6 шаблонов ответов (размер, сроки, состав, гарантия, возврат). Примеры в статье про{" "}
            <Link href="/blog/otvety-na-voprosy-pokupateley" style={styles.link}>ответы на вопросы покупателей</Link>.</li>
          <li style={styles.li}>Все спорные обращения (брак, акты, штрафы) заведите до 30 декабря: сроки ответа на них часто растягиваются.</li>
          <li style={styles.li}>Негативные отзывы с фото не оставляйте без ответа больше 2 дней.</li>
        </ul>

        <h2 style={styles.h2}>Чек-лист из 16 пунктов перед каникулами</h2>
        <h3 style={styles.h3}>Остатки и поставки</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Остатки посчитаны на 14 дней по каждому артикулу</li>
          <li style={styles.li}>Дефицитные позиции догружены до 26 декабря</li>
          <li style={styles.li}>Для артикулов без запаса цена поднята на 8–12%</li>
          <li style={styles.li}>Знаете даты, когда склады принимают поставки после праздников</li>
        </ul>
        <h3 style={styles.h3}>Деньги и реклама</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Рекламный баланс пополнен на 5–7 дней вперёд</li>
          <li style={styles.li}>На кампаниях стоят дневные лимиты</li>
          <li style={styles.li}>Кампании по артикулам без остатка отключены</li>
          <li style={styles.li}>Автоучастие в акциях выключено, цены в акциях не ниже безубыточных</li>
        </ul>
        <h3 style={styles.h3}>Карточки и контент</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Главные фото подарочных товаров обновлены до 25 декабря</li>
          <li style={styles.li}>Кадры проверены на смартфоне в миниатюре</li>
          <li style={styles.li}>Заголовки и описания не содержат устаревших дат и сроков доставки</li>
          <li style={styles.li}>План смены фото на «январские» назначен на 9–10 января</li>
        </ul>
        <h3 style={styles.h3}>Обращения и контроль</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Спорные обращения в поддержку заведены до 30 декабря</li>
          <li style={styles.li}>Шаблоны ответов покупателям готовы</li>
          <li style={styles.li}>Назначен дежурный на каждый день каникул (даже если это вы)</li>
          <li style={styles.li}>Записан список из 3 цифр для ежедневной проверки: заказы, остатки, расход рекламы</li>
        </ul>

        <h2 style={styles.h2}>Пример: что даёт такая подготовка</h2>
        <p style={styles.p}>
          Типичный сценарий на примере небольшого магазина товаров для дома: до каникул он продаёт около 40 заказов
          в день. Без подготовки 4 из 12 артикулов обнуляются к 2 января, реклама работает без лимитов, и за
          10 дней магазин недополучает порядка 25–30% выручки и теряет позиции в поиске, которые восстанавливает
          3–4 недели. С подготовкой по чек-листу выше запас и лимиты держат продажи на 70–80% от обычного уровня,
          а после праздников магазин сразу выходит на рабочий режим. Цифры иллюстративные, но механика именно такая:
          больше всего денег теряется на нулевых остатках и неуправляемой рекламе.
        </p>

        <h2 style={styles.h2}>Что делать 3–10 января</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>3 января — проверить остатки и вернуть рекламные ставки к рабочему уровню.</li>
          <li style={styles.li}>5 января — запланировать поставки на пик «возвращения» спроса.</li>
          <li style={styles.li}>9 января — сменить новогодние фото на нейтральные.</li>
          <li style={styles.li}>10 января — посмотреть итоги по артикулам и составить план на месяц. В этом поможет статья про{" "}
            <Link href="/blog/prodazhi-v-yanvare-2027" style={styles.link}>продажи в январе 2027</Link>.</li>
        </ul>

        <h2 style={styles.h2}>Вывод</h2>
        <p style={styles.p}>
          Каникулы выигрывает не тот, кто больше работает, а тот, кто заранее расставил страховки: остатки,
          лимиты рекламы, цены в акциях и один дежурный просмотр в день. Всё остальное сделает спрос.
          Подготовка занимает 3–4 вечера до 28 декабря, и каждый из них окупается.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Нужны подарочные кадры до 25 декабря?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте Aiviso</Link>
            {" "}— загрузите фото товара, выберите сцену и получите готовые кадры 900 × 1200 для Wildberries и Ozon за пару минут.
            Больше гайдов — в <Link href="/blog" style={{ color: "#7c3aed", textDecoration: "underline" }}>блоге</Link>.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/prodazhi-v-yanvare-2027" style={{ color: "#7c3aed" }}>Как продавать в январе 2027 на WB и Ozon</Link></li>
          <li><Link href="/blog/vozvrat-yanvar-2027" style={{ color: "#7c3aed" }}>Волна январских возвратов</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Aiviso: AI-фото для маркетплейсов</Link></li>
        </ul>
      </article>
    </>
  );
}
