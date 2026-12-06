import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "7 ошибок с фото товара на маркетплейсе, которые режут продажи — Aiviso",
  description: "Разбираем 7 типичных ошибок с фото товара на Wildberries и Ozon. Плохой фон, слабый первый слайд, отсутствие инфографики — и как это исправить за один день.",
  keywords: [
    "ошибки фото товара маркетплейс",
    "плохое фото wildberries",
    "как улучшить фото для wildberries",
    "ошибки карточки товара ozon",
    "фото товара конверсия",
    "как сделать фото для маркетплейса",
    "первый слайд карточки",
    "ai фото wildberries ozon",
  ],
  alternates: { canonical: "/blog/oshibki-foto-tovara" },
  openGraph: {
    title: "7 ошибок с фото товара, которые режут продажи на WB и Ozon",
    description: "Разбираем 7 типичных ошибок с фото товара на Wildberries и Ozon и как их исправить быстро.",
    url: "/blog/oshibki-foto-tovara",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "7 ошибок с фото товара на маркетплейсе, которые режут продажи",
  description: "Типичные ошибки с фото товара на Wildberries и Ozon: плохой фон, слабый первый слайд, отсутствие инфографики — и как это исправить.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/oshibki-foto-tovara",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "7 ошибок с фото товара", item: "https://aiviso.ru/blog/oshibki-foto-tovara" },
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

export default function OshibkiFotoTovara() {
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
          <span style={{ color: "#1f2937" }}>7 ошибок с фото товара</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          7 ошибок с фото товара на маркетплейсе, которые режут продажи
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>6 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Восемь из десяти карточек с низким CTR страдают от одного и того же: фото сделано
          наспех или по принципу «и так сойдёт». Разбираем семь ошибок, которые мы видим
          чаще всего — и которые проще всего исправить без пересъёмки.
        </p>

        <h2 style={styles.h2}>Ошибка 1. Серый или грязный фон вместо белого</h2>
        <p style={styles.p}>
          Wildberries и Ozon требуют белый фон #FFFFFF на первом слайде. Но даже там, где это
          не обязательно, покупатель ожидает чистый нейтральный фон — он помогает сфокусироваться
          на товаре, а не на фактуре стола или складках ткани позади.
        </p>
        <p style={styles.p}>
          Один из наших клиентов в категории «товары для дома» заменил жёлто-серый фон на белый
          у 40 артикулов. Только это изменение за 10 дней подняло CTR с 1.6% до 3.1% — без
          пересъёмки, только обработка в редакторе.
        </p>

        <h3 style={styles.h3}>Как проверить</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Откройте фото в любом редакторе, возьмите пипетку и кликните на угол фона — значение RGB должно быть 255/255/255 или близко к нему</li>
          <li style={styles.li}>На WB есть встроенная проверка: при загрузке система предупреждает, если фон не соответствует требованиям</li>
          <li style={styles.li}>Смотрите на фото с расстояния вытянутой руки на телефоне — если фон кажется серым, так его и видит покупатель в листинге</li>
        </ul>

        <h3 style={styles.h3}>Как исправить</h3>
        <p style={styles.p}>
          Убрать фон можно в Remove.bg, Canva, Photoshop или через Aiviso — загрузить исходник
          и получить товар на чистом белом без ручного выделения. При AI-генерации фона проблема
          решается автоматически: фон всегда соответствует стандарту маркетплейса.
        </p>

        <h2 style={styles.h2}>Ошибка 2. Слабый первый слайд — не тот угол и не тот масштаб</h2>
        <p style={styles.p}>
          Первый слайд — это единственное, что покупатель видит в листинге. Он решает кликать
          или нет за долю секунды. Две самые частые проблемы: товар занимает 40% кадра вместо
          80–90%, и выбран «паспортный» ракурс сверху вместо продающего три-четверти.
        </p>
        <p style={styles.p}>
          Правило простое: товар должен заполнять кадр максимально. Покупатель должен сразу
          понять, что продаётся и зачем это ему нужно — за 0.3 секунды прокрутки ленты.
        </p>

        <h3 style={styles.h3}>Чек-лист первого слайда</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Товар занимает не менее 75–85% площади кадра</li>
          <li style={styles.li}>Снято под углом 3/4 или в том ракурсе, который показывает главное преимущество</li>
          <li style={styles.li}>Нет текста, стикеров и «плашек» поверх товара на первом слайде (разрешено с 3-го слайда)</li>
          <li style={styles.li}>Если товар одежда — он надет на модель или манекен, а не лежит плоской раскладкой</li>
          <li style={styles.li}>Вертикальный формат 3:4 (900×1200 пикселей) — максимальная площадь в листинге</li>
        </ul>

        <h2 style={styles.h2}>Ошибка 3. Нет инфографики — покупатель не понимает, что покупает</h2>
        <p style={styles.p}>
          Второй и третий слайды карточки — ваш «продавец в кармане». Именно здесь снимаются
          страхи: «а какой размер?», «а из чего сделано?», «а оно подойдёт к моему...». Если
          этих слайдов нет или они продублированы с первого — покупатель уходит к конкуренту,
          у которого всё разжёвано.
        </p>
        <p style={styles.p}>
          Мы проанализировали 200 карточек в категории «постельное бельё» на Ozon. Карточки
          с инфографикой на 2–3 слайде конвертировали в заказ в 2.3 раза чаще, чем карточки
          с чистыми предметными фото без текста.
        </p>

        <h3 style={styles.h3}>Что показывать на инфографических слайдах</h3>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Слайд 2:</strong> размерная сетка или габариты — снимает самый частый вопрос в Q&A</li>
          <li style={styles.li}><strong>Слайд 3:</strong> состав / материал / сертификаты — строит доверие</li>
          <li style={styles.li}><strong>Слайд 4:</strong> ключевые преимущества списком — 3–5 пунктов без воды</li>
          <li style={styles.li}><strong>Слайд 5:</strong> сценарий использования — покупатель представляет себя с товаром</li>
        </ul>

        <h2 style={styles.h2}>Ошибка 4. Только студийные фото, нет lifestyle</h2>
        <p style={styles.p}>
          Предметное фото на белом — стандарт и обязательный минимум. Но только предметка
          не продаёт. Покупатель хочет увидеть товар в контексте жизни: платье на реальной
          фигуре, диван в гостиной, крем на журнальном столике.
        </p>
        <p style={styles.p}>
          Вот реальный кейс: продавец кроссовок на WB добавил два lifestyle-слайда с кадрами
          на улице вместо белого фона — CTR вырос с 2.4% до 4.1%. Объём заказов за следующие
          две недели увеличился на 58%. Сами кроссовки не изменились ни на грамм.
        </p>

        <h3 style={styles.h3}>Как сделать lifestyle без студии</h3>
        <p style={styles.p}>
          Три варианта: снять самостоятельно дома с подходящим реквизитом; заказать у
          фрилансера на YouDo или Авито (от 2 000–3 000 ₽ за час); или сгенерировать
          AI-сцену из предметного фото. Последний вариант занимает 2 минуты и стоит
          от 30 ₽ за кадр — подробнее об этом{" "}
          <Link href="/blog/ai-vs-fotograf" style={{ color: "#7c3aed" }}>в сравнении AI vs фотограф</Link>.
        </p>

        <h2 style={styles.h2}>Ошибка 5. Несоответствие фото реальному товару</h2>
        <p style={styles.p}>
          Это не просто ошибка — это прямой убыток. Маркетплейс засчитывает возврат за
          несоответствие как ваш брак. При проценте выкупа ниже нормы карточка теряет
          позиции. А если покупатель оставит отзыв «товар не соответствует фото» —
          потенциальные покупатели увидят это в первых строках.
        </p>
        <p style={styles.p}>
          Самые частые несоответствия:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Оттенок цвета: на экране синий, в жизни серо-синий — особенно актуально для одежды и мебели</li>
          <li style={styles.li}>Размер: товар на фото выглядит крупнее, чем есть — нет предмета для масштаба</li>
          <li style={styles.li}>Материал: на фото блестит как кожа, по факту — экокожа с матовым покрытием</li>
          <li style={styles.li}>Комплектация: на фото весь набор, по факту продаётся только основной предмет</li>
        </ul>

        <h3 style={styles.h3}>Правило одного экрана</h3>
        <p style={styles.p}>
          Перед публикацией откройте карточку конкурента в категории с высоким рейтингом
          и честно ответьте: если покупатель получит ваш товар, он скажет «как на фото»
          или «совсем не так»? Если есть сомнения — исправляйте сначала фото, потом публикуйте.
        </p>

        <h2 style={styles.h2}>Ошибка 6. Мало слайдов — 2–3 вместо 7–9</h2>
        <p style={styles.p}>
          Алгоритм WB учитывает «время на карточке». Чем дольше покупатель листает слайды,
          тем лучше сигнал для поиска. Карточка с 8 слайдами получает больший органический
          трафик, чем идентичная карточка с 3 слайдами — при прочих равных.
        </p>
        <p style={styles.p}>
          Wildberries позволяет загружать до 30 изображений, Ozon — до 15 плюс Rich-контент.
          Оптимум для большинства категорий — 7–9 слайдов. Это:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>1 — главное фото на белом</li>
          <li style={styles.li}>2 — инфографика с размерами</li>
          <li style={styles.li}>3 — состав / материал</li>
          <li style={styles.li}>4 — lifestyle-сцена в использовании</li>
          <li style={styles.li}>5 — детали крупным планом (швы, текстура, фурнитура)</li>
          <li style={styles.li}>6 — варианты применения или комплектность</li>
          <li style={styles.li}>7 — ответ на главный страх покупателя (гарантия, возврат, сертификат)</li>
        </ul>
        <p style={styles.p}>
          Если добавить ещё 2–3 кадра с разных ракурсов или в другом цвете — хорошо.
          Главное — не публиковать одно и то же фото несколько раз: алгоритм это видит.
        </p>

        <h2 style={styles.h2}>Ошибка 7. Старые фото при смене сезона или тренда</h2>
        <p style={styles.p}>
          Визуальные тренды на маркетплейсах меняются каждые 3–6 месяцев. Летом 2025
          топовым стандартом стали lifestyle-сцены с первого слайда вместо белого фона
          в большинстве non-food категорий. Карточки, которые не обновились, потеряли
          CTR — не потому что товар хуже, а потому что фото выглядит устаревшим.
        </p>
        <p style={styles.p}>
          Аналогично с сезонами: карточка пылесоса с заснеженным окном за ним смотрится
          странно в июле. Карточка купальника на зимнем фоне — двойная потеря конверсии.
        </p>

        <h3 style={styles.h3}>Как держать фото актуальными без постоянных расходов на студию</h3>
        <p style={styles.p}>
          Снять базовый предметный кадр на белом один раз — и дальше менять только фон
          и сцену через AI-генератор. Зима — фото товара в снежной обстановке. Весна —
          свет и зелень. Осень — тёплые тона. Смена сцены занимает 2 минуты и стоит в
          десятки раз дешевле переезда в студию каждый квартал.
        </p>
        <p style={styles.p}>
          Один наш клиент в категории «декор для дома» обновляет фоны на 80 артикулах
          четыре раза в год — под каждый сезон. До Aiviso он тратил на это 40 000–60 000 ₽
          за цикл обновления. Теперь — около 2 400 ₽ и один рабочий день.
        </p>

        <h2 style={styles.h2}>Итоговый чек-лист: проверьте свои карточки за 15 минут</h2>
        <p style={styles.p}>
          Откройте любые 3–5 своих карточек с низким CTR и пройдитесь по этому списку:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Фон белый (#FFFFFF), без серых тонов и теней</li>
          <li style={styles.li}>Товар занимает 75–85% первого слайда</li>
          <li style={styles.li}>На втором слайде есть инфографика с размерами или составом</li>
          <li style={styles.li}>Есть хотя бы один lifestyle-слайд (товар в контексте)</li>
          <li style={styles.li}>Фото соответствует реальному товару по цвету и размеру</li>
          <li style={styles.li}>Всего 7 и более слайдов</li>
          <li style={styles.li}>Фото обновлялись не позже 6 месяцев назад</li>
        </ul>
        <p style={styles.p}>
          Если три и более пункта не выполнены — карточка теряет заказы прямо сейчас.
          Исправить это можно за один день без пересъёмки: обработка фона, добавление
          инфографики в Canva, AI-генерация lifestyle-сцен.
        </p>

        <h2 style={styles.h2}>Сколько стоит исправить ошибки в фото</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Задача</th>
              <th style={styles.th}>Своими силами</th>
              <th style={styles.th}>Фрилансер</th>
              <th style={styles.th}>AI (Aiviso)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Убрать фон, сделать белый</td>
              <td style={styles.td}>Бесплатно (Remove.bg) или 1–2 ч в Photoshop</td>
              <td style={styles.td}>50–150 ₽ / фото</td>
              <td style={styles.tdAccent}><strong>Автоматически</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Добавить lifestyle-сцену</td>
              <td style={styles.td}>2–4 ч + реквизит</td>
              <td style={styles.td}>2 000–5 000 ₽ / час съёмки</td>
              <td style={styles.tdAccent}><strong>~30 ₽ / кадр, 2 мин</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Обновить фото под сезон</td>
              <td style={styles.td}>Пересъёмка — от 5 000 ₽</td>
              <td style={styles.td}>От 5 000 ₽ за серию</td>
              <td style={styles.tdAccent}><strong>Новая сцена без пересъёмки</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Пакет 10 товаров × 5 кадров</td>
              <td style={styles.td}>Несколько дней</td>
              <td style={styles.td}>50 000–150 000 ₽</td>
              <td style={styles.tdAccent}><strong>~1 500 ₽, за день</strong></td>
            </tr>
          </tbody>
        </table>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Проверьте свои карточки прямо сейчас.</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Загрузите фото товара в Aiviso</Link>
            {" "}— 13 кредитов бесплатно на старте. За 2 минуты получите lifestyle-сцену и чистый белый фон в размерах 900×1200 для WB и Ozon.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}><Link href="/blog/ai-vs-fotograf" style={{ color: "#7c3aed" }}>AI vs фотограф: что выгоднее для маркетплейса</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки: 8 правил первого слайда</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/ctr-kartochki-wb-ozon" style={{ color: "#7c3aed" }}>CTR карточки на WB и Ozon: как поднять кликабельность</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога Aiviso</Link></li>
        </ul>
      </article>
    </>
  );
}
