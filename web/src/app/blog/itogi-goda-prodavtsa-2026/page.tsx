import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Итоги года селлера: разбор 2026 и план на 2027 — Aiviso",
  description:
    "Как за 3 часа подвести итоги года на WB и Ozon: 6 метрик, разбор каталога по группам, чек-лист из 15 пунктов и план обновления карточек на 2027.",
  alternates: { canonical: "/blog/itogi-goda-prodavtsa-2026" },
  openGraph: {
    title: "Итоги года селлера: разбор 2026 и план на 2027 — Aiviso",
    description:
      "6 метрик, разбор каталога по группам и план обновления карточек на 2027 для селлеров Wildberries и Ozon.",
    url: "/blog/itogi-goda-prodavtsa-2026",
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "итоги года селлера",
    "анализ каталога wildberries",
    "план продаж на 2027",
    "аудит карточек ozon",
    "разбор ассортимента маркетплейс",
    "что продавать в 2027",
    "обновление карточек товара",
    "метрики селлера",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Итоги года селлера: как разобрать 2026 и составить план на 2027",
  description:
    "Пошаговый разбор года для селлера WB и Ozon: метрики, группы товаров, решения по ассортименту и фото, чек-лист.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/itogi-goda-prodavtsa-2026",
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
      name: "Итоги года селлера",
      item: "https://aiviso.ru/blog/itogi-goda-prodavtsa-2026",
    },
  ],
};

const styles = {
  h2: { fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", margin: "44px 0 12px", lineHeight: 1.25 } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 700, margin: "24px 0 10px" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
  link: { color: "#7c3aed", textDecoration: "underline" } as React.CSSProperties,
};

export default function ItogiGodaSellera() {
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
          <span style={{ color: "#1f2937" }}>Итоги года селлера</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Итоги года селлера: как разобрать 2026 и составить план на 2027
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 18 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Между 20 декабря и 10 января продажи на WB и Ozon проседают у большинства категорий, и это
          лучшие две недели для разбора года. Три часа с выгрузкой из личного кабинета дают то, чего
          не даст ни одна реклама: список товаров, которые надо убрать, обновить или масштабировать.
        </p>

        <h2 style={styles.h2}>Зачем разбирать год, а не просто смотреть выручку</h2>
        <p style={styles.p}>
          Выручка за год показывает только размер бизнеса. Она не отвечает на вопросы, от которых
          зависит 2027: какие 20% товаров приносят 80% прибыли, где деньги заморожены в остатках,
          какие карточки стоят на месте уже полгода.
        </p>
        <p style={styles.p}>
          Типичная картина у селлера с каталогом в 40–60 SKU: 8–10 карточек дают около 70% выручки,
          15–20 карточек едва окупают хранение, а ещё 5–8 уходят в минус после комиссии, логистики и
          возвратов. Пока это не посчитано, решения принимаются по ощущениям.
        </p>

        <h2 style={styles.h2}>Шаг 1. Соберите данные за 12 месяцев</h2>
        <p style={styles.p}>
          Вам нужны три выгрузки по каждому маркетплейсу. Всё берётся в личном кабинете, платные
          сервисы аналитики для этого не нужны.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Отчёт о продажах по артикулам.</strong> Заказы, выкупы, возвраты, выручка по месяцам.</li>
          <li style={styles.li}><strong>Финансовый отчёт.</strong> Комиссия, логистика, хранение, штрафы, удержания за рекламу.</li>
          <li style={styles.li}><strong>Аналитика карточек.</strong> Показы, переходы в карточку, добавления в корзину, заказы.</li>
        </ul>
        <p style={styles.p}>
          Сведите всё в одну таблицу: строка — артикул, столбцы — метрики ниже. Если не хочется
          собирать вручную, разберите хотя бы топ-30 артикулов по выручке: они покрывают почти весь
          результат.
        </p>

        <h2 style={styles.h2}>Шаг 2. Посчитайте 6 метрик по каждому артикулу</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Метрика</th>
              <th style={styles.th}>Как считать</th>
              <th style={styles.th}>Тревожный сигнал</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Чистая прибыль на единицу</td>
              <td style={styles.td}>Цена минус комиссия, логистика, хранение, закупка, реклама</td>
              <td style={styles.tdAccent}>Меньше 10% от цены</td>
            </tr>
            <tr>
              <td style={styles.td}>Процент выкупа</td>
              <td style={styles.td}>Выкупы / заказы</td>
              <td style={styles.tdAccent}>Ниже 70% (для одежды ниже 55%)</td>
            </tr>
            <tr>
              <td style={styles.td}>CTR карточки</td>
              <td style={styles.td}>Переходы / показы</td>
              <td style={styles.tdAccent}>Ниже среднего по категории на 30%+</td>
            </tr>
            <tr>
              <td style={styles.td}>Конверсия в заказ</td>
              <td style={styles.td}>Заказы / переходы в карточку</td>
              <td style={styles.tdAccent}>Ниже 3–4% при нормальном CTR</td>
            </tr>
            <tr>
              <td style={styles.td}>Оборачиваемость</td>
              <td style={styles.td}>Остаток / среднесуточные продажи</td>
              <td style={styles.tdAccent}>Больше 90 дней</td>
            </tr>
            <tr>
              <td style={styles.td}>Доля ДРР</td>
              <td style={styles.td}>Расходы на рекламу / выручка с неё</td>
              <td style={styles.tdAccent}>Выше маржи товара</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Важно смотреть на связку CTR и конверсии: они указывают на разные проблемы. Низкий CTR при
          нормальной конверсии — слабое главное фото или заголовок. Нормальный CTR при низкой
          конверсии — карточка обещает одно, а внутри другое: фото, описание или цена не убеждают.
        </p>

        <h2 style={styles.h2}>Шаг 3. Разложите каталог на четыре группы</h2>
        <p style={styles.p}>
          После подсчёта метрик каждый артикул попадает в одну из групп. Для каждой — своё
          действие.
        </p>

        <h3 style={styles.h3}>Группа А: звёзды</h3>
        <p style={styles.p}>
          Высокая прибыль, выкуп выше 75%, оборачиваемость до 45 дней. Таких товаров обычно 10–15%
          каталога. Задача — не потерять: следить за остатками, чтобы не уйти в ноль перед январём, и
          расширять линейку (новые цвета, комплекты, соседние размеры).
        </p>

        <h3 style={styles.h3}>Группа Б: потенциал</h3>
        <p style={styles.p}>
          Хороший товар с проблемной карточкой: просадка по CTR или конверсии при нормальной
          прибыли на единицу. Здесь работает обновление контента. Пример из практики: селлер
          аксессуаров нашёл 9 таких артикулов, заменил главные фото и добавил по 3 кадра с товаром
          в использовании. Через 4 недели CTR вырос с 3,1% до 4,6%, конверсия в заказ — с 3,4% до
          4,2%, а выручка по группе — на 38% при тех же рекламных расходах.
        </p>

        <h3 style={styles.h3}>Группа В: середняки</h3>
        <p style={styles.p}>
          Продаются стабильно, но без роста. Не вкладывайтесь в рекламу, а дайте им шанс через
          обновление фото и SEO. Если за 6–8 недель динамики нет, переводите в группу Г.
        </p>

        <h3 style={styles.h3}>Группа Г: балласт</h3>
        <p style={styles.p}>
          Оборачиваемость больше 120 дней, прибыль близка к нулю или отрицательная. Решение одно:
          распродать со скидкой до конца января и не пополнять. Замороженные 200–400 тысяч рублей в
          остатках, которые не двигаются, обходятся дороже, чем скидка в 25–30%.
        </p>

        <h2 style={styles.h2}>Шаг 4. Найдите, на чём просели карточки</h2>
        <p style={styles.p}>
          Для артикулов группы Б и В пройдите по карточке как покупатель с телефона. Большинство
          проблем с контентом находится за 5 минут на карточку.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Главное фото сливается с конкурентами в выдаче: такой же белый фон, такой же ракурс.</li>
          <li style={styles.li}>Нет фото в масштабе: непонятно, насколько товар большой.</li>
          <li style={styles.li}>Нет кадра с товаром в использовании или на модели.</li>
          <li style={styles.li}>Инфографика нечитаема на экране телефона: мелкий шрифт, больше 12 слов на кадр.</li>
          <li style={styles.li}>Фото не совпадают с реальным товаром после смены партии или упаковки.</li>
          <li style={styles.li}>Первые два кадра не отвечают на главный вопрос покупателя («подойдёт ли мне?»).</li>
        </ul>
        <p style={styles.p}>
          Если нужно переделать фото для 15–30 карточек сразу, классическая съёмка съест
          бюджет и займёт пару недель. Через{" "}
          <Link href="/app" style={styles.link}>генератор Aiviso</Link>{" "}
          можно загрузить один исходник на белом фоне и получить комплект кадров под размер 3:4
          (900 × 1200 для WB и Ozon) за несколько минут. Подробнее о размерах и требованиях — в
          статье{" "}
          <Link href="/blog/razmery-foto-marketpleysov" style={styles.link}>про размеры фото для маркетплейсов</Link>.
        </p>

        <h2 style={styles.h2}>Шаг 5. Составьте план на 2027 год</h2>
        <p style={styles.p}>
          Разбор нужен, чтобы превратить цифры в расписание. Достаточно одной страницы с тремя
          блоками.
        </p>

        <h3 style={styles.h3}>Что делаем с контентом</h3>
        <p style={styles.p}>
          Распределите обновление карточек группы Б по неделям: по 5–8 карточек в неделю. Обновлять
          все сразу не стоит: если после изменений метрики упали, вы не поймёте, что именно
          сработало. Как делать это без потери позиций, описано в разборе{" "}
          <Link href="/blog/obnovit-foto-kartochki-bez-poteri-pozitsiy" style={styles.link}>обновления фото без потери позиций</Link>.
        </p>

        <h3 style={styles.h3}>Что делаем с ассортиментом</h3>
        <p style={styles.p}>
          Лимит на закупку: не больше 25–30% бюджета на новые позиции, остальное — на пополнение
          группы А. Новый товар берите из соседних с группой А категорий: там у вас уже есть
          отзывы, трафик и понимание аудитории.
        </p>

        <h3 style={styles.h3}>Что делаем с датами</h3>
        <p style={styles.p}>
          Отметьте в календаре даты пиков и дедлайны подготовки: за 3–4 недели до сезона нужно
          обновить карточку, за 2 недели — завезти товар. Сезонную сетку на следующий год
          разобрали в{" "}
          <Link href="/blog/marketingovyy-kalendar-marketpleys-2027" style={styles.link}>маркетинговом календаре на 2027</Link>.
        </p>

        <h2 style={styles.h2}>Чек-лист: итоги года за один вечер</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Выгрузите отчёты о продажах и финансовый отчёт за 12 месяцев по каждому маркетплейсу.</li>
          <li style={styles.li}>Сведите данные в одну таблицу по артикулам.</li>
          <li style={styles.li}>Посчитайте чистую прибыль на единицу с учётом всех удержаний.</li>
          <li style={styles.li}>Отметьте артикулы с выкупом ниже 70%.</li>
          <li style={styles.li}>Выпишите артикулы с CTR ниже среднего по категории.</li>
          <li style={styles.li}>Найдите товары с оборачиваемостью больше 90 дней.</li>
          <li style={styles.li}>Разложите каталог на группы А, Б, В, Г.</li>
          <li style={styles.li}>Для группы Г определите цену распродажи и дату окончания.</li>
          <li style={styles.li}>Для группы А проверьте остатки на 4 недели вперёд.</li>
          <li style={styles.li}>Для группы Б составьте график обновления карточек по неделям.</li>
          <li style={styles.li}>Пройдите по трём лучшим карточкам конкурентов и выпишите, чем они сильнее.</li>
          <li style={styles.li}>Проверьте, не изменился ли товар или упаковка с момента съёмки.</li>
          <li style={styles.li}>Зафиксируйте бюджет на новые позиции в процентах от оборота.</li>
          <li style={styles.li}>Внесите в календарь пики 2027 и дедлайны подготовки.</li>
          <li style={styles.li}>Сохраните таблицу: через 3 месяца вы сравните результат с исходной точкой.</li>
        </ul>

        <h2 style={styles.h2}>Типичные ошибки при подведении итогов</h2>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Смотрят только на выручку.</strong> Товар с оборотом 400 тысяч и возвратами 40% может приносить меньше, чем товар с оборотом 150 тысяч.</li>
          <li style={styles.li}><strong>Не учитывают рекламу в прибыли.</strong> Реклама часто съедает всю маржу у «хитовых» артикулов.</li>
          <li style={styles.li}><strong>Сравнивают декабрь с ноябрём.</strong> Ноябрь с распродажей 11.11 всегда выше, сравнивайте с тем же месяцем прошлого года.</li>
          <li style={styles.li}><strong>Откладывают решение по балласту.</strong> Каждый месяц хранения добавляет к убытку.</li>
          <li style={styles.li}><strong>Планируют без дат.</strong> План «обновить фото в первом квартале» не работает, нужен график по неделям.</li>
        </ul>

        <h2 style={styles.h2}>Вывод</h2>
        <p style={styles.p}>
          Итоги года не требуют аналитика и сложных таблиц: хватит выгрузок из кабинета, шести
          метрик и четырёх групп. На выходе у вас три списка: что распродать, что обновить, что
          расширять. Начните с группы Б: именно там обновление карточек даёт самый быстрый рост при
          минимальных вложениях. Ещё больше практик — в{" "}
          <Link href="/blog" style={styles.link}>блоге Aiviso</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Нашли в каталоге карточки с просевшим CTR?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте Aiviso</Link>
            {" "}— загрузите одно фото товара и получите новые кадры под WB и Ozon за пару минут. 13 кредитов на старте бесплатно.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/abc-analiz-kataloga-marketpleys" style={{ color: "#7c3aed" }}>ABC-анализ каталога на маркетплейсе</Link></li>
          <li><Link href="/blog/audit-kartochki-tovara" style={{ color: "#7c3aed" }}>Аудит карточки товара</Link></li>
          <li><Link href="/blog/prodazhi-v-yanvare-2027" style={{ color: "#7c3aed" }}>Как продавать в январе 2027</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Aiviso: AI-фото для карточек</Link></li>
        </ul>
      </article>
    </>
  );
}
