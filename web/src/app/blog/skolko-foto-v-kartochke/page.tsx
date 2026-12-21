import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Сколько фото в карточке WB и Ozon: оптимум — Aiviso",
  description: "Сколько фото нужно в карточке на Wildberries и Ozon: лимиты площадок, оптимальное число слайдов по категориям, порядок кадров и чек-лист.",
  alternates: { canonical: "/blog/skolko-foto-v-kartochke" },
  openGraph: {
    title: "Сколько фото в карточке WB и Ozon: оптимум — Aiviso",
    description: "Лимиты площадок, оптимальное число слайдов по категориям и порядок кадров. Чек-лист для селлера.",
    url: "/blog/skolko-foto-v-kartochke",
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "сколько фото в карточке товара",
    "количество фото wildberries",
    "количество фото ozon",
    "слайды карточки товара",
    "порядок фото в карточке",
    "фото для маркетплейса",
    "конверсия карточки",
    "ai фото для селлеров",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Сколько фото в карточке на Wildberries и Ozon: оптимальное число и порядок кадров",
  description: "Лимиты площадок, оптимальное число слайдов по категориям, порядок кадров и чек-лист для селлера.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/skolko-foto-v-kartochke",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Сколько фото в карточке", item: "https://aiviso.ru/blog/skolko-foto-v-kartochke" },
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

export default function SkolkoFotoVKartochke() {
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
          <span style={{ color: "#1f2937" }}>Сколько фото в карточке</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Сколько фото в карточке на WB и Ozon: оптимальное число и порядок кадров
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 21 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Площадки разрешают загрузить до 30 фото, но покупатель смотрит в среднем 4–6 слайдов.
          Разбираем, сколько кадров нужно вашей категории, в каком порядке их выкладывать и
          где лишнее фото начинает снижать конверсию.
        </p>

        <h2 style={styles.h2}>Лимиты площадок и реальное поведение покупателя</h2>
        <p style={styles.p}>
          Технический лимит и разумное число кадров — разные вещи. Wildberries принимает до 30
          изображений в карточке, Ozon — до 15 фото плюс отдельный блок рич-контента. При этом
          на мобильном, откуда приходит около 80% заказов, покупатель листает слайдер пальцем,
          и большинство останавливается на третьем-пятом кадре.
        </p>
        <p style={styles.p}>Что это значит на практике:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Первые 3 слайда видят почти все, кто открыл карточку.</li>
          <li style={styles.li}>Слайды 4–7 смотрят те, кто уже сомневается и ищет аргумент.</li>
          <li style={styles.li}>Слайды после 8-го смотрят единицы: сравнивают размеры, ищут состав, проверяют упаковку.</li>
        </ul>
        <p style={styles.p}>
          Отсюда правило: самые сильные аргументы кладём в первые пять кадров, остальное
          работает как справочник для тех, кто дошёл до конца.
        </p>

        <h2 style={styles.h2}>Оптимальное число фото по категориям</h2>
        <p style={styles.p}>
          Универсальной цифры нет. Одежде нужно больше кадров, чем бутылке воды. Ориентиры,
          которые мы видим у селлеров, делающих карточки через Aiviso:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Категория</th>
              <th style={styles.th}>Минимум</th>
              <th style={styles.th}>Оптимум</th>
              <th style={styles.th}>Что обязательно</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Одежда, обувь</td>
              <td style={styles.td}>6</td>
              <td style={styles.tdAccent}><strong>8–10</strong></td>
              <td style={styles.td}>Посадка на модели, ткань вблизи, размерная сетка</td>
            </tr>
            <tr>
              <td style={styles.td}>Электроника, гаджеты</td>
              <td style={styles.td}>5</td>
              <td style={styles.tdAccent}><strong>7–9</strong></td>
              <td style={styles.td}>Комплектация, порты, сценарии использования</td>
            </tr>
            <tr>
              <td style={styles.td}>Косметика, уход</td>
              <td style={styles.td}>4</td>
              <td style={styles.tdAccent}><strong>6–8</strong></td>
              <td style={styles.td}>Состав, объём, текстура, способ применения</td>
            </tr>
            <tr>
              <td style={styles.td}>Товары для дома, мебель</td>
              <td style={styles.td}>5</td>
              <td style={styles.tdAccent}><strong>8–10</strong></td>
              <td style={styles.td}>Габариты, интерьер, детали сборки</td>
            </tr>
            <tr>
              <td style={styles.td}>Расходники, продукты</td>
              <td style={styles.td}>3</td>
              <td style={styles.tdAccent}><strong>4–6</strong></td>
              <td style={styles.td}>Упаковка, состав, фасовка, срок годности</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Минимум — это порог, ниже которого карточка выглядит заброшенной. Оптимум — зона,
          где каждый следующий кадр добавляет новый аргумент, а не повторяет предыдущий.
        </p>

        <h2 style={styles.h2}>Порядок кадров: что за чем идёт</h2>
        <h3 style={styles.h3}>Слайды 1–3: решение «открыть или пролистать»</h3>
        <p style={styles.p}>
          Первое фото — главное, на белом или чистом фоне, товар занимает 70–85% кадра. Второе —
          товар в контексте: на модели, в интерьере, в руке. Третье — главное преимущество
          одной фразой: «Ткань не мнётся», «Влагозащита IP67», «Хватает на 60 применений».
        </p>
        <h3 style={styles.h3}>Слайды 4–7: аргументы для сомневающихся</h3>
        <p style={styles.p}>
          Здесь живут детали, которые снимают возражения: крупный план материала, фурнитура,
          сравнение размеров с привычным предметом, комплектация, схема использования.
          Каждый слайд отвечает на один вопрос, который вам задают в чате или оставляют
          в отзывах.
        </p>
        <h3 style={styles.h3}>Слайды 8 и дальше: справочник</h3>
        <p style={styles.p}>
          Таблица размеров, состав, уход, сертификаты, упаковка. Эти кадры не продают, но
          убирают причину вернуть товар: покупатель заранее знает, что получит.
        </p>

        <h2 style={styles.h2}>Когда много фото вредит</h2>
        <p style={styles.p}>
          Лишние слайды плохи не сами по себе, а тем, что размывают сообщение. Три типичных
          случая:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Дубли.</strong> Пять одинаковых ракурсов на белом фоне дают ощущение «накрутки» и не добавляют информации.</li>
          <li style={styles.li}><strong>Мелкий текст.</strong> Инфографика с шестью строками на смартфоне нечитаема, покупатель пролистывает её не читая.</li>
          <li style={styles.li}><strong>Противоречия.</strong> Один кадр обещает «хлопок 100%», другой показывает состав с полиэстером. Это прямой путь к возврату и плохому отзыву.</li>
        </ul>
        <p style={styles.p}>
          Кейс из практики: селлер домашнего текстиля убрал из карточки комплекта постельного
          белья 7 из 17 слайдов — оставил только те, где есть новая информация. CTR из поиска
          почти не изменился, но конверсия из просмотра в корзину выросла с 6,1% до 7,4% за
          три недели. Покупателю стало проще дойти до решения.
        </p>

        <h2 style={styles.h2}>Как собрать нужное число кадров без студии</h2>
        <p style={styles.p}>
          Чаще всего упираются в бюджет: 10 кадров у фотографа — от 5 000 до 25 000 ₽ за товар.
          Для каталога из 50 позиций это неподъёмно. Рабочая схема:
        </p>
        <ol style={{ paddingLeft: 24, margin: "8px 0" }}>
          <li style={styles.li}>Снимите товар один раз на телефон: главный ракурс, 2–3 детали, упаковку.</li>
          <li style={styles.li}>
            Загрузите исходники в <Link href="/app" style={{ color: "#7c3aed" }}>Aiviso</Link> и
            сгенерируйте остальные сцены: товар на модели, в интерьере, на нейтральном фоне
            в формате 3:4 (900 × 1200 для WB и Ozon).
          </li>
          <li style={styles.li}>Проверьте, что детали совпадают с реальным товаром: фурнитура, цвет, принты.</li>
          <li style={styles.li}>Добавьте инфографику с короткими тезисами — не больше 3 строк на слайд.</li>
        </ol>
        <p style={styles.p}>
          Сравнение стоимости по разным подходам разобрано в статье{" "}
          <Link href="/blog/ai-vs-fotograf" style={{ color: "#7c3aed" }}>AI vs фотограф</Link>.
        </p>

        <h2 style={styles.h2}>Чек-лист перед публикацией</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Первое фото читается в миниатюре 150 × 200 px.</li>
          <li style={styles.li}>Все кадры в формате 3:4, без полей и чёрных полос.</li>
          <li style={styles.li}>В первых пяти слайдах есть: товар, контекст, главное преимущество, деталь, размер.</li>
          <li style={styles.li}>Нет двух кадров с одинаковым ракурсом и фоном.</li>
          <li style={styles.li}>Текст на инфографике читается на смартфоне без увеличения.</li>
          <li style={styles.li}>Состав, размеры и комплектация на фото совпадают с характеристиками карточки.</li>
          <li style={styles.li}>Каждый слайд отвечает на конкретный вопрос покупателя.</li>
          <li style={styles.li}>Через 2–3 недели сверили конверсию и убрали слабые кадры.</li>
        </ul>

        <h2 style={styles.h2}>Как проверить, что число кадров подобрано верно</h2>
        <p style={styles.p}>
          Меняйте одну переменную за раз. Добавили три слайда — подождите 14 дней и сравните
          конверсию в корзину с предыдущим периодом при схожем трафике. Если выросла, добавьте
          ещё один блок. Если нет, откатите и пересоберите порядок, а не количество. Подробнее
          про методику — в материале про{" "}
          <Link href="/blog/ab-test-kartochki-marketpleys" style={{ color: "#7c3aed" }}>A/B-тесты карточки</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Нужно добрать кадры для карточки?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте Aiviso</Link>
            {" "}— загрузите одно фото товара и получите готовые сцены в формате 3:4 под WB и Ozon за пару минут.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки</Link></li>
          <li><Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>Размеры фото для маркетплейсов</Link></li>
          <li><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Aiviso: AI-фото для селлеров</Link></li>
        </ul>
      </article>
    </>
  );
}
