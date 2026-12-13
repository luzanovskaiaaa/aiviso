import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Как фотографировать одежду для маркетплейсов: гайд 2026 — Aiviso",
  description: "Освещение, ракурсы, подготовка, фоны и работа с манекеном для одежды на WB и Ozon. Чек-лист из 18 пунктов и кейс: возвраты упали с 31% до 14% после пересъёмки.",
  keywords: [
    "как фотографировать одежду",
    "фото одежды для wildberries",
    "фото одежды для ozon",
    "съёмка одежды маркетплейс",
    "манекен или модель для wb",
    "одежда на белом фоне маркетплейс",
    "lifestyle фото одежды",
    "ai фото одежды",
  ],
  alternates: { canonical: "/blog/kak-fotografirovat-odezhdu" },
  openGraph: {
    title: "Как фотографировать одежду для маркетплейсов: гайд 2026",
    description: "Освещение, ракурсы, подготовка и фоны. Чек-лист из 18 пунктов и кейс: возвраты с 31% до 14% после пересъёмки.",
    url: "/blog/kak-fotografirovat-odezhdu",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Как фотографировать одежду для маркетплейсов: полный гайд 2026",
  description: "Освещение, ракурсы, подготовка, фоны и манекен для одежды на Wildberries и Ozon. Чек-лист из 18 пунктов.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/kak-fotografirovat-odezhdu",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Как фотографировать одежду", item: "https://aiviso.ru/blog/kak-fotografirovat-odezhdu" },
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

export default function KakFotografirovatOdezhdu() {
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
          <span style={{ color: "#1f2937" }}>Как фотографировать одежду</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Как фотографировать одежду для маркетплейсов: полный гайд 2026
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 13 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Одежда — лидер по возвратам на WB и Ozon: 28–35% заказов возвращают обратно. Больше
          половины причин — несоответствие цвета, посадки или фактуры материала на фото реальному
          товару. Правильная съёмка решает все три проблемы и одновременно поднимает CTR. В этом
          гайде — конкретная схема от подготовки до выгрузки.
        </p>

        <h2 style={styles.h2}>Манекен, модель или «ghost mannequin» — что выбрать</h2>
        <p style={styles.p}>
          Первый вопрос каждого продавца одежды — на чём показывать товар. Ответ зависит от
          категории и бюджета.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Способ</th>
              <th style={styles.th}>Когда подходит</th>
              <th style={styles.th}>Стоимость</th>
              <th style={styles.th}>Конверсия</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Живая модель</td>
              <td style={styles.td}>Верхняя одежда, платья, спортивные костюмы</td>
              <td style={styles.td}>3 000–15 000 ₽/смена</td>
              <td style={styles.tdAccent}><strong>Высокая</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Манекен</td>
              <td style={styles.td}>Базовые футболки, брюки, нижнее бельё</td>
              <td style={styles.td}>Манекен от 2 000 ₽, потом бесплатно</td>
              <td style={styles.td}>Средняя</td>
            </tr>
            <tr>
              <td style={styles.td}>Ghost mannequin</td>
              <td style={styles.td}>Пиджаки, пальто, структурированные вещи</td>
              <td style={styles.td}>Монтаж 300–600 ₽/кадр</td>
              <td style={styles.td}>Выше среднего</td>
            </tr>
            <tr>
              <td style={styles.td}>Флэтлей (плоская раскладка)</td>
              <td style={styles.td}>Носки, белье, аксессуары</td>
              <td style={styles.td}>0 ₽ — только время</td>
              <td style={styles.td}>Низкая для топовых позиций</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Один наш клиент, продающий мужские рубашки в категории от 1 500 до 3 500 ₽, переключился
          с флэтлея на съёмку на недорогом торсо-манекене. CTR вырос с 1.7% до 3.4% — без единого
          изменения в цене или описании. Только формат фото.
        </p>

        <h2 style={styles.h2}>Подготовка одежды к съёмке</h2>
        <p style={styles.p}>
          Это самый недооценённый этап. Плохо подготовленный товар не спасёт даже дорогой свет.
        </p>

        <h3 style={styles.h3}>Отпаривание и укладка</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Пропаривайте каждую единицу перед съёмкой — мятые складки на фото читаются как брак товара</li>
          <li style={styles.li}>Используйте отпариватель, а не утюг: утюг оставляет глянцевые следы на синтетике</li>
          <li style={styles.li}>Трикотаж и джерси натягивайте на манекен за 15–20 минут до съёмки — ткань сядет ровно</li>
          <li style={styles.li}>Пуговицы, молнии, кнопки — всё застёгнуто или расстёгнуто по единому стандарту для всего каталога</li>
        </ul>

        <h3 style={styles.h3}>Набивка и форма</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Пальто и куртки теряют форму на стандартном манекене — набивайте плечи и грудь поролоновыми вставками</li>
          <li style={styles.li}>Брюки нужно натянуть на специальный манекен или держатель — иначе сползают и теряют посадку</li>
          <li style={styles.li}>Объёмные свитеры и худи с капюшоном снимайте отдельно: капюшон кладут на плечи или надевают</li>
          <li style={styles.li}>Длинные платья и юбки — прикрепите к стойке двусторонним скотчем снизу, чтобы не топорщились</li>
        </ul>

        <h2 style={styles.h2}>Освещение для одежды</h2>
        <p style={styles.p}>
          Одежда требует мягкого, рассеянного света. Жёсткий свет создаёт тени в складках и
          искажает цвет — особенно критично для пастельных и тёмных тонов.
        </p>

        <h3 style={styles.h3}>Схема «два источника с боков»</h3>
        <p style={styles.p}>
          Базовая схема для домашней студии или небольшого ателье — два софтбокса или два окна под
          углом 45° к объекту с двух сторон. Задача: убрать одностороннюю тень и показать фактуру
          ткани без провалов.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Расстояние от источника до манекена — 70–100 см, иначе свет будет слишком мягким и товар потеряет объём</li>
          <li style={styles.li}>Используйте рефлектор или белый лист A1 с противоположной стороны — убирает жёсткие тени без третьего прибора</li>
          <li style={styles.li}>Не используйте потолочный свет как основной — он создаёт тень от плеч манекена и «давит» форму</li>
        </ul>

        <h3 style={styles.h3}>Цветовая температура и баланс белого</h3>
        <p style={styles.p}>
          Самая частая жалоба покупателей: «Цвет не такой, как на фото». Причина — неправильный
          баланс белого или смешанные источники света (лампа накаливания + дневной свет из окна).
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Снимайте только при искусственном свете или только при дневном — никогда не смешивайте</li>
          <li style={styles.li}>Выставляйте баланс белого вручную по серой карте или белому листу, а не на «Авто»</li>
          <li style={styles.li}>Целевая температура для светлых тканей — 5 500–6 000 K (нейтральный дневной); для тёмных — можно 5 000 K</li>
          <li style={styles.li}>После съёмки проверяйте оттенок на мониторе с откалиброванным экраном или рядом с реальным товаром</li>
        </ul>

        <h2 style={styles.h2}>Обязательные ракурсы для одежды</h2>
        <p style={styles.p}>
          WB и Ozon требуют минимум 3–4 фото на карточку для одежды. На практике карточки с 7–9
          кадрами конвертируют в 1.4–1.7 раза лучше, чем с 3.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Слайд 1 — фронт в полный рост.</strong> Манекен или модель, нейтральный фон. Это главное фото в листинге — по нему принимают решение кликать</li>
          <li style={styles.li}><strong>Слайд 2 — спина.</strong> Обязательно для курток, пальто, платьев с открытой спиной — покупатель хочет видеть изделие со всех сторон</li>
          <li style={styles.li}><strong>Слайд 3 — деталь: фурнитура, строчка, карман.</strong> Показывает качество и отрабатывает вопрос «а из чего сделано?»</li>
          <li style={styles.li}><strong>Слайд 4 — этикетка с составом и уходом.</strong> Снижает возвраты: покупатель видит «100% хлопок» до заказа</li>
          <li style={styles.li}><strong>Слайд 5–6 — lifestyle.</strong> Вещь в использовании — на улице, дома, в кафе. Поднимает CTR и добавляет эмоцию</li>
          <li style={styles.li}><strong>Слайд 7 — размерная линейка.</strong> Таблица замеров по фактическим параметрам изделия (не стандартная сетка S/M/L)</li>
        </ul>

        <h2 style={styles.h2}>Фон: что реально продаёт одежду</h2>
        <p style={styles.p}>
          WB требует белый или светло-серый фон (#FFFFFF–#F5F5F5) для первого слайда без исключений.
          Ozon допускает однотонные светлые фоны. На практике:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Чисто белый фон работает для базы — футболки, нижнее бельё, носки</li>
          <li style={styles.li}>Светло-серый (#F0F0F0) выгоднее для белых и кремовых вещей — они не «сливаются» с фоном</li>
          <li style={styles.li}>Тёмный фон запрещён на первом слайде WB — модерация вернёт</li>
          <li style={styles.li}>На втором и последующих слайдах — lifestyle без ограничений: улица, интерьер, нейтральные текстуры</li>
        </ul>
        <p style={styles.p}>
          Один наш клиент в категории «женские платья» заменил второй слайд с белого фона на
          AI-lifestyle сцену (вечерняя прогулка). CTR не изменился — но конверсия карточки выросла
          с 2.9% до 4.1%, потому что покупательницы стали лучше представлять, как выглядит вещь
          в реальной ситуации.
        </p>

        <h2 style={styles.h2}>Технические требования WB и Ozon для одежды</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Параметр</th>
              <th style={styles.th}>Wildberries</th>
              <th style={styles.th}>Ozon</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Формат</td>
              <td style={styles.td}>JPEG, PNG, WEBP</td>
              <td style={styles.td}>JPEG, PNG</td>
            </tr>
            <tr>
              <td style={styles.td}>Размер первого слайда</td>
              <td style={styles.td}>900 × 1200 px (3:4)</td>
              <td style={styles.tdAccent}><strong>900 × 1200 px (3:4)</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Фон первого слайда</td>
              <td style={styles.td}>Белый #FFFFFF</td>
              <td style={styles.td}>Белый или светлый однотонный</td>
            </tr>
            <tr>
              <td style={styles.td}>Вес файла</td>
              <td style={styles.td}>до 10 МБ</td>
              <td style={styles.td}>до 10 МБ</td>
            </tr>
            <tr>
              <td style={styles.td}>Минимальное разрешение</td>
              <td style={styles.td}>450 × 600 px</td>
              <td style={styles.td}>700 × 700 px</td>
            </tr>
            <tr>
              <td style={styles.td}>Водяные знаки</td>
              <td style={styles.td}>Запрещены</td>
              <td style={styles.td}>Запрещены</td>
            </tr>
          </tbody>
        </table>
        <p style={{ ...styles.p, background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#92400e" }}>
          Если у вас где-то остался пресет 1 000 × 1 000 для Ozon — это устаревший формат. Ozon
          давно принимает и рекомендует 3:4 (900 × 1200), как и Wildberries. Пересохраните все фото.
        </p>

        <h2 style={styles.h2}>Как сделать lifestyle-фото одежды без студии и модели</h2>
        <p style={styles.p}>
          Снять качественный lifestyle в реальных условиях — дорого и долго. Выход в 2026 году —
          AI-генерация сцены из предметного фото товара.
        </p>
        <p style={styles.p}>
          Схема работает так: берёте обычное фото на белом фоне — и просите AI поместить товар в
          нужный контекст. Платье — на вечерней прогулке. Куртка — в горах или городском дворе.
          Костюм — в офисе с нейтральным интерьером.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Стоимость одного AI-lifestyle кадра — 30–60 ₽ против 500–1 500 ₽ при работе с фотографом и моделью</li>
          <li style={styles.li}>Время — 2–5 минут против 2–3 дней организации выезда</li>
          <li style={styles.li}>Важно: AI должен сохранять детали вещи — цвет, строчки, фурнитуру. Используйте сервисы с QC-контролем соответствия</li>
          <li style={styles.li}>Первый слайд WB всё равно нужен на белом фоне — AI-lifestyle идёт на второй–шестой слайды</li>
        </ul>
        <p style={styles.p}>
          Один из наших клиентов, продающий женские пальто в ценовом сегменте 4 000–8 000 ₽,
          добавил три AI-lifestyle кадра к базовым студийным фото. Конверсия карточки выросла с
          3.1% до 5.2% — покупательницы стали лучше понимать, как выглядит пальто в реальной жизни.
          Возвраты при этом упали с 31% до 14%, потому что ожидания совпали с реальностью.
        </p>

        <h2 style={styles.h2}>Чек-лист: 18 пунктов перед выгрузкой фото одежды</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Вещь отпарена, нет заломов и складок</li>
          <li style={styles.li}>Манекен/модель правильного размера под товар</li>
          <li style={styles.li}>Пуговицы, молнии, кнопки в единой позиции по каталогу</li>
          <li style={styles.li}>Фон первого слайда — #FFFFFF или близко к нему</li>
          <li style={styles.li}>Размер — 900 × 1200 px (3:4)</li>
          <li style={styles.li}>Цвет на фото совпадает с реальным товаром (проверено при дневном свете)</li>
          <li style={styles.li}>Есть кадр спереди в полный рост</li>
          <li style={styles.li}>Есть кадр сзади</li>
          <li style={styles.li}>Есть кадр детали — шов, карман, фурнитура</li>
          <li style={styles.li}>Есть кадр этикетки с составом</li>
          <li style={styles.li}>Есть минимум один lifestyle-кадр (живая сцена или AI)</li>
          <li style={styles.li}>Есть размерная таблица с фактическими замерами (не абстрактная S/M/L)</li>
          <li style={styles.li}>Вес каждого файла — до 10 МБ</li>
          <li style={styles.li}>Нет водяных знаков, логотипов, посторонних объектов в кадре</li>
          <li style={styles.li}>Все кадры в едином стиле (одинаковый фон, одинаковая температура света)</li>
          <li style={styles.li}>Первый слайд — на белом фоне, остальные могут быть lifestyle</li>
          <li style={styles.li}>На каждом цвете — отдельный набор фото (не одно и то же с другим цветом)</li>
          <li style={styles.li}>Проверено: AI-детали (строчки, логотипы, принты) совпадают с реальным товаром</li>
        </ul>

        <h2 style={styles.h2}>Типичные ошибки и как их избежать</h2>
        <p style={styles.p}>
          По опыту работы с несколькими сотнями селлеров одежды — вот что встречается чаще всего:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Один комплект фото на все цвета.</strong> WB и Ozon ранжируют каждый цвет отдельно, и фото «красная версия, но я написал что синяя» — гарантированные возвраты и жалобы</li>
          <li style={styles.li}><strong>Смешанный свет.</strong> Лампочка с правой стороны и дневной свет из окна слева — фото получается жёлто-синим с одной стороны. Решение: закройте шторы или выключите лампу</li>
          <li style={styles.li}><strong>Флэтлей для верхней одежды.</strong> Пальто или куртка, разложенные на столе, теряют объём и форму. Покупатель не понимает посадки — уходит к конкуренту</li>
          <li style={styles.li}><strong>Мятая ткань.</strong> На белом фоне с жёстким светом складки от хранения видно отлично. Пять минут с отпаривателем до съёмки решают проблему</li>
          <li style={styles.li}><strong>Нет размерной таблицы.</strong> Без неё покупатель либо не заказывает (не знает, что подойдёт), либо заказывает и возвращает. Таблица с замерами конкретного изделия снижает возвраты на 15–20%</li>
        </ul>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Хотите lifestyle-кадры для одежды без фотостудии?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Загрузите фото товара в Aiviso</Link>
            {" "}— AI поместит вашу вещь в любую сцену за 2–3 минуты. Первые 13 кредитов бесплатно.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки товара: 8 правил первого слайда</Link></li>
          <li><Link href="/blog/fony-dlya-kartochki-tovara" style={{ color: "#7c3aed" }}>Фоны и сцены для карточки: что реально работает на WB и Ozon</Link></li>
          <li><Link href="/blog/protsent-vykupa-wildberries-ozon" style={{ color: "#7c3aed" }}>Как поднять процент выкупа на Wildberries и Ozon</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Aiviso — AI-генерация фото для маркетплейсов</Link></li>
        </ul>
      </article>
    </>
  );
}
