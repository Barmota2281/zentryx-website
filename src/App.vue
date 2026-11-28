<template>
  <header class="wrap topbar">
    <a class="brand" href="#" aria-label="Zentryx — на главную">zen<span>tryx</span></a>
    <nav aria-label="Основная навигация">
      <a href="#projects">Проекты</a>
      <a href="#about">О нас</a>
      <a href="#contact">Контакт</a>
    </nav>
    <span class="availability">● Открыты к проектам</span>
  </header>

  <main>
    <section class="wrap hero" aria-labelledby="hero-title">
      <div>
        <div class="eyebrow">Независимая digital-студия</div>
        <h1 id="hero-title">Идеи, которые <span>работают.</span></h1>
        <p class="hero-copy">
          Zentryx превращает сложные задачи в ясные цифровые решения — от первой концепции до
          готового продукта.
        </p>
        <a class="button" href="#projects">Смотреть проекты <span aria-hidden="true">↘</span></a>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="glyph">Z.</div></div>
    </section>

    <section id="projects" class="wrap" aria-labelledby="projects-title">
      <div class="section-heading">
        <div>
          <div class="eyebrow">Избранное</div>
          <h2 id="projects-title">Делаем с умом.</h2>
        </div>
        <p class="section-note">
          Каждый проект начинается с вопроса «зачем?» — и заканчивается решением, которое приносит
          пользу.
        </p>
      </div>
      <div class="projects">
        <article class="project">
          <span class="project-number">01 / DIGITAL PRODUCT</span>
          <h3>Forma</h3>
          <p>Платформа, которая делает заботу о себе ежедневной привычкой.</p>
          <div class="tags"><span>Стратегия</span><span>UI/UX</span><span>Разработка</span></div>
        </article>
        <article class="project">
          <span class="project-number">02 / BRAND & WEB</span>
          <h3>Northstar</h3>
          <p>Новый цифровой образ для команды, меняющей городскую среду.</p>
          <div class="tags"><span>Брендинг</span><span>Веб-дизайн</span></div>
        </article>
        <article class="project">
          <span class="project-number">03 / E-COMMERCE</span>
          <h3>Mono Objects</h3>
          <p>Интернет-магазин предметов для дома, где важна каждая деталь.</p>
          <div class="tags"><span>Арт-дирекшн</span><span>Разработка</span></div>
        </article>
      </div>
    </section>

    <section id="about" class="wrap about" aria-labelledby="about-title">
      <div>
        <div class="eyebrow">Кто мы</div>
        <h2 id="about-title">Меньше шума.<br />Больше смысла.</h2>
      </div>
      <p class="about-copy">
        <strong>Мы — небольшая команда стратегов, дизайнеров и разработчиков.</strong> Работаем на
        стыке бренда и технологий, чтобы создавать понятные интерфейсы, сильные визуальные системы
        и продукты, которыми действительно удобно пользоваться.
      </p>
    </section>

    <section id="contact" class="wrap" aria-labelledby="contact-title">
      <div class="contact">
        <div>
          <div class="eyebrow">Есть идея?</div>
          <h2 id="contact-title">Давайте сделаем её реальностью.</h2>
          <p>Расскажите, что задумали — обсудим следующий шаг.</p>
        </div>
        <a class="button" href="mailto:hello@zentryx.studio"
          >Написать нам <span aria-hidden="true">↗</span></a
        >
      </div>
    </section>
  </main>

  <footer class="wrap">
    <a class="brand" href="#" aria-label="Zentryx — наверх">zen<span>tryx</span></a>
    <span>© 2026 Zentryx. Создано с вниманием.</span>
    <a href="mailto:hello@zentryx.studio">hello@zentryx.studio</a>
  </footer>
</template>
