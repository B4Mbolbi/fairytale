# ⏳ Таймлайн событий

> *«Время — это иллюзия. Особенно когда ждешь вертолет».*

Здесь собрана хронология нашей истории. Реальные события переплетаются с фантазиями, снами и мысленными телепортами.

<div class="timeline">

<div class="timeline-item">
  <div class="timeline-dot"></div>
  <div class="timeline-content">
    <h3>🐛 Декабрь. Ночной дебаг</h3>
    <p><strong>Реальность:</strong> Разработчик ловит NullReferenceException из-за пропущенной точки с запятой (поставил запятую). Терминал горит красным, резиновая уточка осуждает. Баг побеждён в 00:04.</p>
  </div>
</div>

<div class="timeline-item">
  <div class="timeline-dot"></div>
  <div class="timeline-content">
    <h3>📱 Декабрь. Свайп в неизвестность</h3>
    <p><strong>Реальность:</strong> После дебага, от скуки и одиночества, он открывает сайт знакомств. Его анкета — «вайбовое» селфи снизу в балаклаве и «по приколу - а почему бы и нет))».</p>
  </div>
</div>

<div class="timeline-item">
  <div class="timeline-dot"></div>
  <div class="timeline-content">
    <h3>💬 Декабрь. Первое сообщение</h3>
    <p><strong>Реальность:</strong> Он находит профиль Татьяны (дружеское общение, Близнецы, 158 см, рукоделие, рыбалка, фантастика, чай) и отправляет: «Привет, не желаешь познакомиться ???». Ждёт ответа от сервера.</p>
  </div>
</div>

<div class="timeline-item">
  <div class="timeline-dot"></div>
  <div class="timeline-content">
    <h3>🗺️ Декабрь. Глюк в картах</h3>
    <p><strong>Реальность:</strong> Таня скидывает геометку своего района. Карты Сережи выдают точку в океане. Рождается шутка про Атлантиду и русалку.</p>
  </div>
</div>

<div class="timeline-item">
  <div class="timeline-dot"></div>
  <div class="timeline-content">
    <h3>🛫 Арка 2. Дорога на Север</h3>
    <p><strong>Сказка:</strong> Сборы, пурга, отмена рейсов, вертолет и знакомство с пилотом Михаилом Анатольевичем.</p>
  </div>
</div>

<div class="timeline-item">
  <div class="timeline-dot"></div>
  <div class="timeline-content">
    <h3>🏠 Арка 3. Тепло и первый подарок</h3>
    <p><strong>Сказка:</strong> Встреча у синей двери, чай с корицей, кривые снежинки, отцовские шорты и ночь на диване.</p>
  </div>
</div>

</div>

<style>
.timeline {
  position: relative;
  padding: 20px 0;
  margin: 40px 0;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--vp-c-divider);
}

.timeline-item {
  position: relative;
  padding-left: 50px;
  margin-bottom: 30px;
}

.timeline-dot {
  position: absolute;
  left: 14px;
  top: 6px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  border: 3px solid var(--vp-c-bg);
  box-shadow: 0 0 0 2px var(--vp-c-brand-1);
}

.timeline-content h3 {
  margin-top: 0;
  color: var(--vp-c-brand-1);
}
</style>