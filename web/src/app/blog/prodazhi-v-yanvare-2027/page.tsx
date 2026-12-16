import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Как продавать в январе 2027 на WB и Ozon: план за 2 недели — Aiviso",
  description: "Январь — не мёртвый сезон, если подготовиться за 2 недели. Категории с ростом в январе, обновление фото и цены, план из 14 шагов для продавцов WB и Ozon.",
  keywords: [
    "продажи в январе на маркетплейсе",
    "январь wildberries продажи",
    "январь ozon падение продаж",
    "что продаётся в январе на wb",
    "подготовка к январю маркетплейс",
    "как поднять продажи в январе",
    "сезонность на wildberries",
    "мёртвый сезон маркетплейс",
    "январь 2027 wb ozon",
  ],
  alternates: { canonical: "/blog/prodazhi-v-yanvare-2027" },
  openGraph: {
    title: "Как продавать в январе 2027 на WB и Ozon: план за 2 недели",
    description: "Январь — не мёртвый сезон, если подготовиться за 2 недели. Категории с ростом, обновление фото, план из 14 шагов.",
    url: "/blog/prodazhi-v-yanvare-2027",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Как продавать в январе 2027 на WB и Ozon: план подготовки за 2 недели",
  description: "Январь — не мёртвый сезон, если подготовиться заранее. Категории с ростом, обновление карточек, стратегия цен и план из 14 шагов.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/prodazhi-v-yanvare-2027",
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
      name: "Как продавать в январе 2027",
      item: "https://aiviso.ru/blog/prodazhi-v-yanvare-2027",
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

export default function ProdazhiVYanvare2027() {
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
          <span style={{ color: "#1f2937" }}>Продажи в январе 2027</span>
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
          Как продавать в январе 2027 на WB и Ozon: план подготовки за 2 недели
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>16 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Январь пугает большинство продавцов: праздники, покупательская усталость, пустые корзины. Но данные по
          WB и Ozon говорят о другом — 11 категорий в январе растут, а не падают. Задача не пережить январь, а
          подготовиться к нему так, чтобы вырваться вперёд конкурентов, пока они «отдыхают до февраля».
        </p>

        <h2 style={styles.h2}>Почему январь — это возможность, а не провал</h2>
        <p style={styles.p}>
          Да, общий трафик на WB и Ozon в первые 10 дней января падает на 20–35% относительно декабря. Но декабрь —
          это аномальный пик, а не норма. Если сравнивать январь с ноябрём, падение составляет 8–12%, и только
          в первые 2 недели. К 15–20 января рынок восстанавливается.
        </p>
        <p style={styles.p}>
          Один из наших клиентов в категории «товары для фитнеса» в январе 2026 вырос на 41% к декабрю — просто
          потому что обновил карточки под новогодние резолюции 2 января, пока конкуренты были в отпуске. Пока
          остальные выходили из праздников, он уже занял топ поиска по запросам «гантели», «коврик для йоги»,
          «резинки для фитнеса».
        </p>

        <h2 style={styles.h2}>Категории, которые растут в январе</h2>
        <p style={styles.p}>Не все ниши одинаково реагируют на январь. Вот категории, где январь — сезон:</p>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Категория</th>
              <th style={styles.th}>Динамика к декабрю</th>
              <th style={styles.th}>Причина</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Спорт и фитнес</td>
              <td style={styles.tdAccent}><strong>+25–45%</strong></td>
              <td style={styles.td}>Новогодние обещания и скидки на абонементы</td>
            </tr>
            <tr>
              <td style={styles.td}>Диетическое питание, БАД</td>
              <td style={styles.tdAccent}><strong>+30–60%</strong></td>
              <td style={styles.td}>«Начинаю с января», детокс-тренды</td>
            </tr>
            <tr>
              <td style={styles.td}>Органайзеры и хранение</td>
              <td style={styles.tdAccent}><strong>+20–35%</strong></td>
              <td style={styles.td}>Расхламление после праздников</td>
            </tr>
            <tr>
              <td style={styles.td}>Книги и канцелярия</td>
              <td style={styles.td}>+10–20%</td>
              <td style={styles.td}>Ежедневники, планировщики на новый год</td>
            </tr>
            <tr>
              <td style={styles.td}>Товары для животных</td>
              <td style={styles.td}>Стабильно</td>
              <td style={styles.td}>Несезонный спрос, нет провала</td>
            </tr>
            <tr>
              <td style={styles.td}>Одежда (базовая)</td>
              <td style={styles.td}>−5–10% в начале, +15% к концу января</td>
              <td style={styles.td}>Скидки и распродажа зимних коллекций</td>
            </tr>
            <tr>
              <td style={styles.td}>Электроника</td>
              <td style={styles.td}>−15–25%</td>
              <td style={styles.td}>Пик был на НГ и 11.11 — спрос временно исчерпан</td>
            </tr>
          </tbody>
        </table>

        <p style={styles.p}>
          Если ваш товар попадает в категории с ростом — январь надо использовать активно. Если нет — это время
          обновить карточки, пересмотреть SEO и подготовить фото к февральскому пику (14 февраля, 23 февраля, 8 марта).
        </p>

        <h2 style={styles.h2}>Психология январского покупателя: чем он отличается</h2>
        <p style={styles.p}>
          Декабрьский покупатель спешит, принимает решение за 30 секунд и готов платить больше. Январский — спокоен,
          сравнивает, читает отзывы, изучает характеристики. Это значит:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>Описание важно больше, чем обычно.</strong> Январский покупатель дочитывает до конца — покажите
            состав, материал, размеры, кейсы применения.
          </li>
          <li style={styles.li}>
            <strong>Отзывы решают.</strong> Декабрьских заказов много — просите отзывы активно через вкладыши,
            чтобы к январю карточка выглядела надёжно.
          </li>
          <li style={styles.li}>
            <strong>Цена чувствительнее.</strong> После декабрьских трат бюджет у покупателей меньше — разрыв
            с конкурентом в 50–100 ₽ ощущается острее.
          </li>
          <li style={styles.li}>
            <strong>Визуал «нового начала» работает.</strong> Фото товара в контексте «старт», «новый год», «с нуля»
            даёт лучший CTR, чем нейтральный белый фон.
          </li>
        </ul>

        <h2 style={styles.h2}>Обновление фото под январский спрос</h2>
        <p style={styles.p}>
          Декабрьские карточки с НГ-декором и подарочной упаковкой нужно менять к 1–2 января. Покупатель видит
          ёлку и мандарины в слайдере 15 января — и подсознательно считает карточку «старой», даже если товар тот же.
        </p>

        <h3 style={styles.h3}>Фото для категорий «нового старта»</h3>
        <p style={styles.p}>
          Если ваш товар попадает в тему «с нового года начну», фото должны это считывать:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Фитнес — чистый зал, раннее утро, минималистичный интерьер</li>
          <li style={styles.li}>БАД, витамины — светлый стол, стакан воды, утренняя рутина</li>
          <li style={styles.li}>Органайзеры — аккуратные полки, «до/после» расхламления</li>
          <li style={styles.li}>Ежедневники и канцелярия — открытый разворот с планом, кофе рядом</li>
        </ul>
        <p style={styles.p}>
          Генерация таких lifestyle-сцен через{" "}
          <Link href="/app" style={{ color: "#7c3aed" }}>Aiviso</Link> занимает 2 минуты на карточку — не нужно
          ждать фотографа или заказывать реквизит. Загрузил исходник, выбрал сцену, скачал в размере 900×1200
          для WB и Ozon.
        </p>

        <h3 style={styles.h3}>Инфографика: что добавить в январе</h3>
        <p style={styles.p}>Для январских карточек хорошо работают слайды с:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Конкретными результатами: «−3 кг за 30 дней», «очистит за 7 дней»</li>
          <li style={styles.li}>Сравнением «было / стало» — декабрьский хаос vs январский порядок</li>
          <li style={styles.li}>Чеклистом «как использовать с первого дня»</li>
          <li style={styles.li}>Цифрой срока: «результат за 14 дней»</li>
        </ul>

        <h2 style={styles.h2}>Стратегия цен в январе: не демпинговать, а маневрировать</h2>
        <p style={styles.p}>
          Первый инстинкт многих продавцов в январе — снизить цену и «разогнать» карточку. Это не всегда
          правильно. Алгоритмы WB и Ozon смотрят на конверсию, а не только на цену — если ваша карточка слабая,
          демпинг только съест маржу без роста заказов.
        </p>
        <p style={styles.p}>Правильная последовательность:</p>
        <ol style={{ paddingLeft: 24 }}>
          <li style={styles.li}>
            <strong>Сначала — карточка.</strong> Обновите главное фото, добавьте инфографику, заполните характеристики.
            Только потом думайте о цене.
          </li>
          <li style={styles.li}>
            <strong>Снижение цены имеет смысл</strong>, если у вас уже есть отзывы (10+), хорошее главное фото
            и вы проигрываете конкуренту с аналогичной карточкой только по цене.
          </li>
          <li style={styles.li}>
            <strong>Участие в акциях WB и Ozon в январе</strong> выгодно для фитнеса, БАД и базовой одежды — там
            трафик вырос, и скидочный бэйдж реально конвертирует.
          </li>
          <li style={styles.li}>
            <strong>Для товаров с провальным январём</strong> (электроника, подарки) — не снижайте агрессивно.
            Лучше сохраните маржу и направьте бюджет на подготовку к 14 февраля.
          </li>
        </ol>

        <h2 style={styles.h2}>SEO: какие запросы растут в январе</h2>
        <p style={styles.p}>
          Поиск на маркетплейсах в январе сдвигается к «функциональным» запросам — покупатель ищет решение задачи,
          а не подарок. Добавьте в заголовки и описание:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>«для похудения», «для занятий дома», «для начинающих»</li>
          <li style={styles.li}>«на каждый день», «базовый», «повседневный»</li>
          <li style={styles.li}>«практичный», «удобный», «долговечный» — не «подарочный»</li>
          <li style={styles.li}>«2027» — покупатели ищут актуальные товары нового года</li>
        </ul>
        <p style={styles.p}>
          Уберите из заголовков «подарочный», «на НГ», «новогодний» — они снижают конверсию в январе.
          Алгоритм WB подсвечивает несоответствие сезону.
        </p>

        <h2 style={styles.h2}>14-шаговый план подготовки к январю</h2>
        <p style={styles.p}>Если у вас есть 2 недели до НГ — вот что делать прямо сейчас:</p>

        <h3 style={styles.h3}>До 25 декабря</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Определите, какие ваши товары попадают в «январские» категории</li>
          <li style={styles.li}>Сделайте новые lifestyle-фото под темы «нового старта» для этих товаров</li>
          <li style={styles.li}>Обновите инфографику: уберите НГ-декор, добавьте январские триггеры</li>
          <li style={styles.li}>Проверьте остатки: в январских категориях стоки надо пополнить до 15 декабря</li>
          <li style={styles.li}>Подготовьте вкладыши с просьбой об отзыве — декабрьские покупатели дадут их в январе</li>
        </ul>

        <h3 style={styles.h3}>1–5 января</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Загрузите новые фото на WB и Ozon — не ждите 10 января</li>
          <li style={styles.li}>Обновите заголовки: уберите «новогодний», добавьте «2027»</li>
          <li style={styles.li}>Проверьте цены конкурентов — они тоже меняют их в праздники</li>
          <li style={styles.li}>Запустите базовую рекламу с бюджетом −30% к декабрю: трафика меньше, ставки дешевле</li>
        </ul>

        <h3 style={styles.h3}>6–15 января</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Смотрите CTR обновлённых карточек — если ниже 3%, переделайте главное фото</li>
          <li style={styles.li}>Добавьте ответы на вопросы покупателей — январь хорош для работы с Q&A</li>
          <li style={styles.li}>Оцените конверсию по новым карточкам: цель — не хуже ноября</li>
          <li style={styles.li}>Начните подготовку карточек к 14 февраля — до него 4 недели</li>
        </ul>

        <h2 style={styles.h2}>Кейс: как один продавец заработал в январе больше, чем в ноябре</h2>
        <p style={styles.p}>
          Продавец в категории «товары для организации хранения» (корзины, органайзеры, ящики под кровать) обычно
          получал в январе −25% к ноябрю и считал это нормой. В январе 2026 мы порекомендовали ему:
        </p>
        <ol style={{ paddingLeft: 24 }}>
          <li style={styles.li}>
            Поменять главное фото с «корзина на белом фоне» на «аккуратные полки в прихожей» — вышло через Aiviso
            за день без фотосъёмки
          </li>
          <li style={styles.li}>
            Добавить второй слайд с заголовком «Расхламись в январе» и 4 сценами применения
          </li>
          <li style={styles.li}>
            Заменить в заголовке «органайзер подарочный» на «органайзер для хранения вещей»
          </li>
          <li style={styles.li}>Снизить цену на 7%, войти в акцию Ozon «Январские скидки»</li>
        </ol>
        <p style={styles.p}>
          Результат: январь 2026 вышел на <strong>+18% к ноябрю 2025</strong>. Не из-за взрывного роста трафика —
          просто CTR вырос с 1.9% до 4.1%, а конкуренты в январе карточки не обновляли.
        </p>

        <h2 style={styles.h2}>Что делать, если ваш товар не из «январских» категорий</h2>
        <p style={styles.p}>
          Если вы продаёте электронику, подарочные наборы или украшения — январь объективно тяжелее. Но это не
          значит, что надо просто ждать. Январь — лучшее время для работы, которую не делают в декабре:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>Полный аудит карточек.</strong> Проверьте каждый артикул по чек-листу: главное фото, заголовок,
            характеристики, описание, инфографика. В январе на это есть время.
          </li>
          <li style={styles.li}>
            <strong>Обновление фото под весну.</strong> 14 февраля и 8 марта — через 7 и 11 недель. Алгоритм
            начинает «прогревать» карточки к праздникам за 3–4 недели. Если загрузите фото 1 февраля — уже поздно.
            Загружайте в январе.
          </li>
          <li style={styles.li}>
            <strong>SEO-ревизия.</strong> Собери новые ключи через MPStats или бесплатные инструменты WB. Заголовок
            и атрибуты — самое влиятельное на позиции, и менять их лучше в «тихий» период.
          </li>
          <li style={styles.li}>
            <strong>Работа с отзывами.</strong> Ответьте на все неотвеченные негативные, обновите ответы на вопросы
            Q&A. Это улучшает позиции тихо, без рекламного бюджета.
          </li>
        </ul>

        <h2 style={styles.h2}>Итого: январский план одной страницей</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Определить, в какой «январской» или «нейтральной» категории вы находитесь</li>
          <li style={styles.li}>Обновить фото до 1–2 января: убрать НГ-тематику, добавить «старт» и функциональный контекст</li>
          <li style={styles.li}>Скорректировать заголовки: убрать «подарочный», добавить «2027» и функциональные запросы</li>
          <li style={styles.li}>Пополнить стоки для январских категорий до 25 декабря</li>
          <li style={styles.li}>Снизить рекламный бюджет на 20–30%, но не отключать — ставки в январе дешевле</li>
          <li style={styles.li}>Использовать январский «тихий» период для аудита, SEO и подготовки к 14 февраля</li>
          <li style={styles.li}>Работать с отзывами — декабрьские покупатели оставят их в январе</li>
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
          <p style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 700, color: "#5b21b6" }}>
            Обновите карточки к январю за 2 минуты на артикул
          </p>
          <p style={{ margin: "0 0 12px", fontSize: 14, color: "#374151" }}>
            Загрузите фото в <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Aiviso</Link> —
            выберите сцену «январский старт», скачайте в размере 900×1200 для WB и Ozon. Первые 13 кредитов бесплатно.
          </p>
          <Link
            href="/app"
            style={{
              display: "inline-block",
              padding: "10px 20px",
              background: "#7c3aed",
              color: "white",
              borderRadius: 10,
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Попробовать бесплатно
          </Link>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/mertvyy-sezon-marketpleys" style={{ color: "#7c3aed" }}>
              Мёртвый сезон на маркетплейсе: план действий для роста
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/sezonnye-tovary-kalendar-2026" style={{ color: "#7c3aed" }}>
              Сезонные товары: календарь продаж 2026
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/obnovit-foto-kartochki-bez-poteri-pozitsiy" style={{ color: "#7c3aed" }}>
              Как обновить фото карточки и не потерять позиции
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog" style={{ color: "#7c3aed" }}>
              Все статьи блога
            </Link>
          </li>
        </ul>
      </article>
    </>
  );
}
