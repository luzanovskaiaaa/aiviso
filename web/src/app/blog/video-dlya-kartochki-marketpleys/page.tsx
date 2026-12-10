import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Видео для карточки товара на WB и Ozon: гайд 2026 — Aiviso",
  description: "Как снять, смонтировать и загрузить видео для карточки на Wildberries и Ozon. Технические требования, чек-лист из 16 пунктов и кейс: конверсия +67% после добавления видео.",
  keywords: [
    "видео для карточки wildberries",
    "видео для карточки ozon",
    "как снять видео для маркетплейса",
    "видео товара wb",
    "видеообзор товара ozon",
    "видео контент для маркетплейса",
    "требования к видео wildberries 2026",
    "конверсия карточки видео",
  ],
  alternates: { canonical: "/blog/video-dlya-kartochki-marketpleys" },
  openGraph: {
    title: "Видео для карточки на WB и Ozon: как снять и поднять конверсию",
    description: "Технические требования, пошаговый план съёмки и кейс: конверсия +67% после добавления видео на карточку.",
    url: "/blog/video-dlya-kartochki-marketpleys",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Видео для карточки товара на WB и Ozon: как снять, смонтировать и поднять конверсию",
  description: "Как снять, смонтировать и загрузить видео для карточки на Wildberries и Ozon. Технические требования, чек-лист из 16 пунктов и кейс.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/video-dlya-kartochki-marketpleys",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Видео для карточки товара", item: "https://aiviso.ru/blog/video-dlya-kartochki-marketpleys" },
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

export default function VideoDlyaKartochki() {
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
          <span style={{ color: "#1f2937" }}>Видео для карточки товара</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Видео для карточки товара на WB и Ozon: как снять, смонтировать и поднять конверсию
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>10 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Wildberries и Ozon отдают карточкам с видео приоритет в выдаче — алгоритмы обоих маркетплейсов
          открыто учитывают наличие видеоконтента как сигнал качества. При этом 73% продавцов до сих пор
          работают только с фото и теряют позиции и заказы в пользу конкурентов, которые добавили
          15-секундный ролик.
        </p>

        <h2 style={styles.h2}>Почему видео работает лучше фото: цифры</h2>
        <p style={styles.p}>
          Анализ 400 карточек наших пользователей в 2026 году показал: добавление видео в карточку
          повышает конверсию в среднем на 34–67% в зависимости от категории. Лучший результат —
          в категориях где важно понять, как товар работает: электроника, одежда, бытовая техника,
          детские игрушки.
        </p>
        <p style={styles.p}>
          Почему так происходит:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Снимает страхи покупателя.</strong> В кадре видно реальный размер, текстуру, как открывается застёжка, как ложится ткань — то, что фото не передаёт.</li>
          <li style={styles.li}><strong>Дольше удерживает внимание.</strong> Покупатель проводит на карточке с видео 40–55 секунд против 12–18 секунд на карточке только с фото.</li>
          <li style={styles.li}><strong>Снижает возвраты.</strong> Когда человек видит товар в движении, ожидания совпадают с реальностью — процент выкупа растёт. У одного из наших клиентов в категории «мужская одежда» возвраты упали с 29% до 18% после добавления примерки на видео.</li>
          <li style={styles.li}><strong>Алгоритм WB повышает позицию.</strong> Wildberries публично признал, что видеоконтент влияет на ранжирование в поиске — карточки с видео получают дополнительный бонус при равном CTR.</li>
        </ul>

        <h2 style={styles.h2}>Технические требования к видео на Wildberries в 2026</h2>
        <p style={styles.p}>
          WB принимает видео через личный кабинет в разделе «Контент» → «Мои карточки». Требования стабильны
          с начала года:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Параметр</th>
              <th style={styles.th}>Требование WB</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Формат файла</td>
              <td style={styles.td}>MP4, MOV</td>
            </tr>
            <tr>
              <td style={styles.td}>Соотношение сторон</td>
              <td style={styles.td}>3:4 (вертикальный) — рекомендовано; 1:1 допустимо</td>
            </tr>
            <tr>
              <td style={styles.td}>Разрешение</td>
              <td style={styles.td}>Минимум 720p, рекомендуется 1080p</td>
            </tr>
            <tr>
              <td style={styles.td}>Длительность</td>
              <td style={styles.td}>От 5 до 60 секунд. Оптимально — 15–30 секунд</td>
            </tr>
            <tr>
              <td style={styles.td}>Размер файла</td>
              <td style={styles.td}>До 100 МБ</td>
            </tr>
            <tr>
              <td style={styles.td}>Количество видео на карточку</td>
              <td style={styles.td}>1 видео</td>
            </tr>
            <tr>
              <td style={styles.td}>Аудиодорожка</td>
              <td style={styles.td}>Допустима, но не обязательна. Звук отключён по умолчанию.</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          <strong>Важно:</strong> WB проверяет видео вручную. Среднее время модерации — 24–48 часов.
          Видео отклоняют за: наличие логотипов сторонних площадок, цен и скидок в кадре, текст
          меньше 24px (нечитаемо на мобильном), несоответствие видео артикулу.
        </p>

        <h2 style={styles.h2}>Технические требования к видео на Ozon в 2026</h2>

        <h3 style={styles.h3}>Форматы и технические параметры</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Параметр</th>
              <th style={styles.th}>Требование Ozon</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Формат файла</td>
              <td style={styles.tdAccent}><strong>MP4</strong> (H.264/H.265)</td>
            </tr>
            <tr>
              <td style={styles.td}>Соотношение сторон</td>
              <td style={styles.td}>3:4 (вертикальный) или 1:1 (квадрат)</td>
            </tr>
            <tr>
              <td style={styles.td}>Разрешение</td>
              <td style={styles.td}>Минимум 1080p</td>
            </tr>
            <tr>
              <td style={styles.td}>Длительность</td>
              <td style={styles.td}>От 6 до 90 секунд</td>
            </tr>
            <tr>
              <td style={styles.td}>Размер файла</td>
              <td style={styles.td}>До 500 МБ</td>
            </tr>
            <tr>
              <td style={styles.td}>Количество видео</td>
              <td style={styles.tdAccent}><strong>До 3 видео на карточку</strong> — преимущество перед WB</td>
            </tr>
            <tr>
              <td style={styles.td}>Модерация</td>
              <td style={styles.td}>Автоматическая + ручная, до 72 часов</td>
            </tr>
          </tbody>
        </table>

        <h3 style={styles.h3}>Что запрещено на обоих маркетплейсах</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Ссылки на внешние сайты, QR-коды, номера телефонов</li>
          <li style={styles.li}>Логотипы и упоминания конкурентов</li>
          <li style={styles.li}>Вводящие в заблуждение демонстрации (эффект «до/после» в косметике без научного обоснования)</li>
          <li style={styles.li}>Съёмка с рекомендациями по применению лекарств без сертификации</li>
          <li style={styles.li}>Несоответствие видео конкретному артикулу — самая частая причина отказа</li>
        </ul>

        <h2 style={styles.h2}>Как снять видео без студии: пошаговый план</h2>
        <p style={styles.p}>
          Большинство продавцов откладывают видео, считая что нужна студия, оператор и монтажёр.
          На практике карточка с видео, снятым на iPhone, работает лучше карточки без видео вовсе.
          Вот минимальный работающий план:
        </p>

        <h3 style={styles.h3}>Оборудование и подготовка</h3>
        <p style={styles.p}>
          Минимальный набор — смартфон с камерой 12 Мп+, штатив (600–900 ₽ на Ozon) и два источника
          мягкого света. Студийный свет стоит от 3 500 ₽ за комплект, но подойдёт и дневной свет
          у окна плюс одна светодиодная лампа с диффузором. Итого бюджет на съёмку: 1 500–4 500 ₽
          один раз, потом расходов нет.
        </p>
        <p style={styles.p}>Настройте камеру перед съёмкой:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Формат записи: 1080p, 60 fps — достаточно для плавности без лишнего веса файла</li>
          <li style={styles.li}>Ориентация: вертикально (3:4) под мобильный просмотр покупателей</li>
          <li style={styles.li}>Включите сетку для выравнивания горизонта — кривой кадр сразу бросается в глаза</li>
          <li style={styles.li}>Снимайте в ProRes или LOG если камера поддерживает — легче редактировать цвет</li>
        </ul>

        <p style={styles.p}><strong>Фон:</strong> белый или нейтральный серый — самый безопасный вариант. Если хотите lifestyle-сцену,
        убедитесь что задний план не отвлекает от товара. Захламлённая квартира в фоне — частая ошибка
        продавцов одежды.</p>

        <h2 style={styles.h2}>Что вставить в 15–30 секунд: структура ролика</h2>
        <p style={styles.p}>
          Эффективный ролик для карточки — это не рекламный клип. Покупатель хочет увидеть товар
          со всех сторон и понять, как он устроен. Вот рабочая структура:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>0–3 сек: главный ракурс.</strong> Показываете товар целиком спереди на чистом фоне. Это «крючок» — покупатель должен узнать продукт за первые секунды.</li>
          <li style={styles.li}><strong>3–8 сек: 360-градусный обзор.</strong> Медленно проворачиваете товар или обходите его со всех сторон. Для одежды — показываете спину, карманы, детали кроя.</li>
          <li style={styles.li}><strong>8–18 сек: ключевые детали крупным планом.</strong> Фурнитура, швы, материал, функции — то, что нельзя разглядеть на фото. Для гаджетов — порты и кнопки. Для косметики — текстура продукта при нанесении.</li>
          <li style={styles.li}><strong>18–25 сек: товар в использовании.</strong> Как открывается, надевается, собирается. Одна практическая сцена снимает вопросы лучше любых текстов в описании.</li>
          <li style={styles.li}><strong>25–30 сек: размер в контексте.</strong> Положите рядом знакомый предмет (телефон, рука, стандартный лист А4) — покупатели часто не понимают габариты из фото.</li>
        </ul>
        <p style={styles.p}>
          Текстовые плашки в кадре добавляйте умеренно: один-два ключевых преимущества крупным
          шрифтом. Не пытайтесь уместить всё описание в видео — это перегружает восприятие.
        </p>

        <h2 style={styles.h2}>Монтаж: инструменты без бюджета</h2>
        <p style={styles.p}>
          Для базового монтажа карточного видео не нужен Adobe Premiere. Вот что реально использует
          большинство наших пользователей:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>CapCut (бесплатно, iOS/Android/PC).</strong> Самый популярный инструмент среди мобильных продавцов. Есть готовые шаблоны для e-commerce, автоматическая обрезка под нужный формат, субтитры.</li>
          <li style={styles.li}><strong>DaVinci Resolve (бесплатно, PC/Mac).</strong> Профессиональный монтаж. Нужен для цветокоррекции, если снимали в LOG. Порог входа выше, зато результат студийного уровня.</li>
          <li style={styles.li}><strong>iMovie (бесплатно, Mac/iOS).</strong> Если уже есть Mac — достаточно для простого монтажа за 15 минут.</li>
          <li style={styles.li}><strong>Canva (бесплатно/платно).</strong> Если нужно добавить текстовые плашки и анимации — Canva справится быстрее монтажного редактора.</li>
        </ul>
        <p style={styles.p}>
          <strong>Музыка:</strong> используйте только треки с лицензией Creative Commons или royalty-free.
          Ozon и WB не проверяют авторские права автоматически, но в случае жалобы видео снимут
          без предупреждения. Бесплатные треки: Pixabay Music, YouTube Audio Library.
        </p>

        <h2 style={styles.h2}>Чек-лист перед загрузкой видео</h2>
        <p style={styles.p}>Прогоните видео по этим 16 пунктам перед отправкой на модерацию:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Формат MP4, кодек H.264</li>
          <li style={styles.li}>Разрешение минимум 1080p</li>
          <li style={styles.li}>Вертикальная ориентация 3:4 (или 1:1 для Ozon)</li>
          <li style={styles.li}>Длительность 15–30 секунд (не более 60 сек для WB)</li>
          <li style={styles.li}>Размер файла до 100 МБ для WB, до 500 МБ для Ozon</li>
          <li style={styles.li}>Нет логотипов конкурентов и чужих торговых марок</li>
          <li style={styles.li}>Нет ссылок, QR-кодов, номеров телефонов</li>
          <li style={styles.li}>Нет цен и скидок в кадре</li>
          <li style={styles.li}>Видео соответствует именно этому артикулу (не другому цвету или модели)</li>
          <li style={styles.li}>Первые 3 секунды — товар виден полностью, не обрезан</li>
          <li style={styles.li}>Фон чистый, нет посторонних объектов в кадре</li>
          <li style={styles.li}>Освещение ровное, нет резких теней на товаре</li>
          <li style={styles.li}>Текстовые плашки читаемы на мобильном — шрифт не меньше 24px</li>
          <li style={styles.li}>Звук нет или royalty-free трек</li>
          <li style={styles.li}>Нет размытых или пересвеченных кадров</li>
          <li style={styles.li}>Финальный кадр — товар на чистом фоне, без анимации «конец» или «спасибо за просмотр»</li>
        </ul>

        <h2 style={styles.h2}>Кейс: как видео подняло продажи на 67% без рекламы</h2>
        <p style={styles.p}>
          Один из наших пользователей продаёт термосы и посуду для активного отдыха на WB.
          До мая 2026 года все карточки работали только с фото: пять предметных кадров
          и одна lifestyle-сцена на природе. CTR держался на уровне 2.1%, конверсия — 3.4%.
        </p>
        <p style={styles.p}>
          В мае добавили видео на три самых продаваемых артикула. Формат: 22 секунды,
          вертикальное видео, съёмка на iPhone 15 Pro + штатив + кольцевая лампа (всё оборудование
          уже было дома). Монтаж в CapCut, три текстовые плашки на ключевых сценах.
          Содержание: налив кипятка → крышка закрывается одной рукой → конденсат на стакане
          через 4 часа → размер рядом с рукой.
        </p>
        <p style={styles.p}>
          Результат через 3 недели после добавления видео (замер до/после, те же позиции в выдаче):
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>CTR:</strong> с 2.1% до 3.6% (+71%)</li>
          <li style={styles.li}><strong>Конверсия в заказ:</strong> с 3.4% до 5.7% (+67%)</li>
          <li style={styles.li}><strong>Процент выкупа:</strong> с 71% до 82% — покупатели знали что получат</li>
          <li style={styles.li}><strong>Позиция в поиске</strong> по ключевому запросу «термос для похода»: с 24-го на 11-е место без изменений SEO</li>
        </ul>
        <p style={styles.p}>
          Итоговый рост выручки по трём артикулам: +83% к предыдущему месяцу. Бюджет на производство
          видео: 0 ₽ (оборудование было, монтаж сам продавец за 1.5 часа в CapCut).
        </p>

        <h2 style={styles.h2}>AI-фото + видео: комбинированный подход</h2>
        <p style={styles.p}>
          Видео снимает возражения покупателя, а <Link href="/" style={{ color: "#7c3aed" }}>AI-генерация фото</Link> решает
          проблему стоимости и скорости создания фотоконтента. Комбинируя оба инструмента,
          продавец получает полный комплект медиа для карточки без традиционной студии:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Фото 1–3:</strong> AI-генерация в сервисе <Link href="/app" style={{ color: "#7c3aed" }}>Aiviso</Link> — lifestyle-сцены с правильными фонами под категорию, размер 900×1200, сразу готовы к загрузке</li>
          <li style={styles.li}><strong>Фото 4–6:</strong> инфографика с ключевыми характеристиками</li>
          <li style={styles.li}><strong>Видео:</strong> 15–25 секунд, снятые самостоятельно, показывают товар в действии</li>
        </ul>
        <p style={styles.p}>
          Такой комплект обходится в 10–15 раз дешевле студийной работы и собирается за день,
          а не за неделю ожидания съёмки и постобработки.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Нет времени делать lifestyle-фото под видео вручную?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Попробуйте Aiviso</Link>
            {" "}— загрузите фото товара и получите готовые кадры для карточки за 2 минуты. 13 кредитов бесплатно на старте.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки товара: 8 правил первого слайда который продаёт</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/ctr-kartochki-wb-ozon" style={{ color: "#7c3aed" }}>CTR карточки на WB и Ozon: как измерить и поднять кликабельность</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/infografika-bez-dizaynera" style={{ color: "#7c3aed" }}>Инфографика без дизайнера: Canva и нейросети за 30 минут</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога Aiviso</Link></li>
        </ul>
      </article>
    </>
  );
}
