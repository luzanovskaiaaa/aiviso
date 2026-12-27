import type { Metadata } from "next";
import Link from "next/link";

const SLUG = "inventarizatsiya-sklada-marketpleys-2026";
const TITLE = "Инвентаризация на WB и Ozon: сверка остатков до 31 декабря";

export const metadata: Metadata = {
  title: "Инвентаризация остатков на WB и Ozon — Aiviso",
  description: "Как сверить остатки на складах Wildberries и Ozon перед закрытием года: акты расхождений, сроки претензий, чек-лист из 15 пунктов и расчёт потерь.",
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: "Сверка остатков, акты расхождений и претензии по потерянному товару до конца года. Чек-лист и расчёт.",
    url: `/blog/${SLUG}`,
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "инвентаризация склада wildberries",
    "сверка остатков ozon",
    "потерянный товар wb",
    "акт расхождений маркетплейс",
    "претензия по потере товара",
    "остатки на складе маркетплейса",
    "закрытие года селлер",
    "учёт товара fbo",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: "Как сверить остатки на складах Wildberries и Ozon перед закрытием года и вернуть деньги за потерянный товар.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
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
    { "@type": "ListItem", position: 3, name: "Инвентаризация остатков", item: `https://aiviso.ru/blog/${SLUG}` },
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
};

export default function InventarizatsiyaSklada() {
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
          <span style={{ color: "#1f2937" }}>Инвентаризация остатков</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Инвентаризация на WB и Ozon: сверка остатков до 31 декабря
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 27 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Каждый год часть товара на складах маркетплейсов «теряется» в отчётах: не принят, списан как брак,
          застрял в возврате. До 31 декабря это ещё можно оспорить и вернуть деньги, в январе придётся
          доказывать задним числом. Разбираем, что сверять и в каком порядке.
        </p>

        <h2 style={styles.h2}>Зачем сверять остатки именно сейчас</h2>
        <p style={styles.p}>
          Три причины, почему конец декабря — удобный момент. Первая: у вас есть актуальная картина по году,
          и расхождения легко найти. Вторая: у площадок есть сроки на претензии, и поставки октября–ноября
          как раз подходят к границе. Третья: от остатков на 31 декабря зависит учёт и налоговая база,
          особенно если вы считаете прибыль по методу «доходы минус расходы».
        </p>
        <p style={styles.p}>
          Пример из практики: у селлера детской одежды было 4 200 единиц в учёте и 4 037 в личном кабинете
          Wildberries. Разница 163 штуки по средней себестоимости 380 ₽ — это 61 940 ₽. Из них 110 штук
          вернули по претензии с актами приёмки, остальное признали браком по вине селлера.
        </p>

        <h2 style={styles.h2}>Шаг 1. Соберите свои данные</h2>
        <p style={styles.p}>
          Сверка начинается не с кабинета маркетплейса, а с вашего учёта. Нужны три цифры по каждому артикулу:
          сколько вы отгрузили на склад площадки, сколько продано и сколько возвращено.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Выгрузите все накладные на поставку за 2026 год с количеством в штуках.</li>
          <li style={styles.li}>Выгрузите отчёт о продажах и возвратах за тот же период.</li>
          <li style={styles.li}>Добавьте остатки на собственном складе и у фулфилмента, если он есть.</li>
          <li style={styles.li}>Соберите в одну таблицу: артикул, отгружено, продано, возвращено, ожидаемый остаток.</li>
        </ul>

        <h2 style={styles.h2}>Шаг 2. Сравните с кабинетом площадки</h2>
        <h3 style={styles.h3}>Wildberries</h3>
        <p style={styles.p}>
          В разделе поставок сверьте количество в отгрузке и принятое количество. Отдельно проверьте остатки
          по складам и отчёт о платной приёмке. Расхождение между «отгружено» и «принято» — первое место,
          где теряется товар.
        </p>
        <h3 style={styles.h3}>Ozon</h3>
        <p style={styles.p}>
          Откройте отчёт по остаткам на складах и сравните его с заявками на поставку. Проверьте статусы
          «Утрачен», «Списан» и «Не принят». Для каждого такого статуса площадка обязана приложить причину,
          а для утраты по её вине предусмотрена компенсация.
        </p>

        <h2 style={styles.h2}>Где чаще всего прячутся расхождения</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Тип расхождения</th>
              <th style={styles.th}>Как проявляется</th>
              <th style={styles.th}>Что делать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Недопринятый товар</td>
              <td style={styles.td}>Принято меньше, чем в накладной</td>
              <td style={styles.td}>Акт приёмки + фото упаковки при отгрузке</td>
            </tr>
            <tr>
              <td style={styles.td}>Потеря на складе</td>
              <td style={styles.td}>Остаток есть в учёте, в кабинете его нет</td>
              <td style={styles.td}>Претензия на компенсацию по себестоимости</td>
            </tr>
            <tr>
              <td style={styles.td}>Возврат не оприходован</td>
              <td style={styles.td}>Покупатель вернул, на склад не пришло</td>
              <td style={styles.td}>Запрос по номеру заказа и статусу возврата</td>
            </tr>
            <tr>
              <td style={styles.td}>Ошибочное списание</td>
              <td style={styles.td}>Годный товар списан как брак</td>
              <td style={styles.td}>Фото партии и документы на оспаривание</td>
            </tr>
            <tr>
              <td style={styles.td}>Двойной учёт у вас</td>
              <td style={styles.td}>Учли и в резерве, и на складе</td>
              <td style={styles.td}>Исправить свою таблицу, претензия не нужна</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Шаг 3. Подайте претензии с доказательствами</h2>
        <p style={styles.p}>
          Претензия без доказательств почти всегда заканчивается отказом. Что прикладывать:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>накладная на поставку с количеством и датой;</li>
          <li style={styles.li}>фото и видео упаковки перед отправкой, с видимой маркировкой коробов;</li>
          <li style={styles.li}>акт приёмки или скриншот статуса поставки;</li>
          <li style={styles.li}>расчёт суммы: количество × себестоимость или цена продажи, как велит регламент площадки;</li>
          <li style={styles.li}>номера заказов, если речь о возвратах.</li>
        </ul>
        <p style={styles.p}>
          Подавайте отдельную претензию на каждую поставку. Общая заявка «потерялось 300 штук за год» рассматривается
          дольше и чаще отклоняется.
        </p>

        <h2 style={styles.h2}>Шаг 4. Решите, что делать с залежавшимся</h2>
        <p style={styles.p}>
          Инвентаризация — повод посмотреть и на медленные остатки. Артикулы, которые не продавались 90 дней,
          платят за хранение и тормозят оборачиваемость. На каждый такой артикул есть три варианта:
          распродажа со скидкой, вывоз со склада, обновление карточки.
        </p>
        <p style={styles.p}>
          Последний вариант недооценивают. Если фото в карточке устарели, а конкуренты показывают товар в сценах
          и с инфографикой, продажи можно оживить без скидки. Заново собрать главное фото и 4–5 слайдов
          через <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Aiviso</Link> —
          вопрос нескольких минут и около 150 ₽ за карточку. Один селлер аксессуаров обновил фото у 18
          залежавшихся артикулов в декабре, и к концу месяца 11 из них продали больше 30 штук против 5–6 штук ранее.
        </p>

        <h2 style={styles.h2}>Чек-лист инвентаризации: 15 пунктов</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Выгрузить накладные на поставки за год.</li>
          <li style={styles.li}>Выгрузить отчёты о продажах и возвратах.</li>
          <li style={styles.li}>Свести данные в таблицу по артикулам.</li>
          <li style={styles.li}>Сравнить с остатками в кабинете WB.</li>
          <li style={styles.li}>Сравнить с остатками в кабинете Ozon.</li>
          <li style={styles.li}>Выписать все расхождения больше 2 штук.</li>
          <li style={styles.li}>Отметить статусы «утрачен», «списан», «не принят».</li>
          <li style={styles.li}>Собрать фото и видео упаковки по спорным поставкам.</li>
          <li style={styles.li}>Подать претензии отдельно по каждой поставке.</li>
          <li style={styles.li}>Проверить невозвращённые возвраты по номерам заказов.</li>
          <li style={styles.li}>Посчитать сумму потерь по себестоимости.</li>
          <li style={styles.li}>Выделить артикулы без продаж 90 дней.</li>
          <li style={styles.li}>Принять решение по каждому: скидка, вывоз, новое фото.</li>
          <li style={styles.li}>Зафиксировать остатки на 31 декабря скриншотом и выгрузкой.</li>
          <li style={styles.li}>Передать данные бухгалтеру или внести в учёт.</li>
        </ul>

        <h2 style={styles.h2}>Сколько можно вернуть</h2>
        <p style={styles.p}>
          Ориентир по опыту селлеров: расхождения в 1–3% от годового оборота поставок встречаются у большинства
          магазинов, и обоснованно оспаривается примерно половина. Для магазина с отгрузкой 2 млн ₽ в месяц это
          до 360 000 ₽ расхождений за год и 100 000–180 000 ₽ возможного возврата. Без сверки эти деньги
          остаются в разделе «потери» и не возвращаются никогда.
        </p>

        <h2 style={styles.h2}>Итог</h2>
        <p style={styles.p}>
          Выделите на сверку один рабочий день: полдня на таблицу, полдня на претензии. Начните с самых дорогих
          артикулов, там сумма оправдывает усилия. Если останутся залежавшиеся позиции, не спешите с уценкой,
          сначала проверьте, как выглядит карточка. Календарь продаж на начало года посмотрите в
          материале <Link href="/blog/prodazhi-v-yanvare-2027" style={{ color: "#7c3aed", textDecoration: "underline" }}>про январские продажи</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Есть залежавшиеся артикулы?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте Aiviso</Link>
            {" "}— загрузите фото товара и получите новые кадры для карточки за пару минут, прежде чем снижать цену.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/novogodnie-kanikuly-marketpleys-2027" style={{ color: "#7c3aed" }}>Новогодние каникулы на маркетплейсе</Link></li>
          <li><Link href="/blog/itogi-goda-prodavtsa-2026" style={{ color: "#7c3aed" }}>Итоги года продавца</Link></li>
          <li><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Aiviso: AI-фото для карточек</Link></li>
        </ul>
      </article>
    </>
  );
}
