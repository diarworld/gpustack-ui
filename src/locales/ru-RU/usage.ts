export default {
  'usage.title': 'Использование',
  'usage.filter.user': 'Фильтр по пользователю',
  'usage.filter.model': 'Фильтр по модели',
  'usage.filter.apikey': 'Фильтр по API-ключу',
  'usage.filter.metric': 'Метрика',
  'usage.filter.groupBy': 'Группировать по',
  'usage.filter.group.user': 'Пользователь',
  'usage.filter.group.model': 'Модель',
  'usage.filter.group.apikey': 'API-ключ',
  'usage.filter.inputTokens': 'Входные Token',
  'usage.filter.outputTokens': 'Выходные Token',
  'usage.filter.totalTokens': 'Всего Token',
  'usage.filter.apiRequests': 'API-запросы',
  'usage.filter.modelsUsed': 'Использованные модели',
  'usage.table.user.modelsUsed': 'Использованные модели',
  'usage.table.user.apiKeysUsed': 'Использованные API-ключи',
  'usage.table.lastActive': 'Последняя активность',
  'usage.filter.granularity': 'Детализация',
  'usage.filter.granularity.hour': 'Час',
  'usage.filter.granularity.day': 'День',
  'usage.filter.granularity.week': 'Неделя',
  'usage.filter.granularity.month': 'Месяц',
  'usage.tabs.summary': 'Обзор',
  'usage.tabs.tokens': 'Token',
  'usage.tabs.limits': 'Лимиты',
  'usage.tabs.gpuInstances': 'GPU-инстансы',
  'usage.tabs.storage': 'Хранилище',
  'usage.tabs.resets': 'Сбросы лимитов',
  'usage.tabs.resourceEvents': 'События',
  'usage.tabs.models': 'Модели',
  'usage.tabs.apikeys': 'API-ключи',
  'usage.tabs.users': 'Пользователь',
  'usage.export.chart': 'Экспортировать данные графика',
  'usage.export.table': 'Экспортировать данные таблицы',
  'usage.export.rows': 'Будет экспортировано около {total} строк.',
  'usage.export.rowsSlow':
    'Будет экспортировано около {total} строк. Это может занять некоторое время — не закрывайте эту страницу.',
  'usage.export.rowsExceeded':
    'Около {total} строк — больше лимита в {limit} строк за один экспорт. Сократите период до {days} дней или добавьте фильтры.',
  'usage.export.error.tooLarge':
    'Этот запрос возвращает около {total} строк — больше лимита в {limit} строк за один экспорт. Сократите период до {days} дней или добавьте фильтры.',
  'usage.export.splitAsCsv':
    'Результат слишком велик для одного файла, поэтому будет выгружен в виде {parts} файлов CSV в ZIP-архиве.',
  'usage.export.csvFallback':
    'Результат превышает ограничение Excel в {limit} строк на лист, поэтому будет экспортирован в CSV вместо xlsx.',
  'usage.export.error.splitTooManyParts':
    'При разбиении получится {total} файлов — больше лимита в {limit}. Сузьте период или экспортируйте меньше таблиц за один раз.',
  'usage.export.estimateFailed':
    'Не удалось оценить размер экспорта, поэтому в предпросмотре нет столбцов. Скачивание по-прежнему доступно; сервер в любом случае контролирует ограничения.',
  'usage.export.error.failed': 'Не удалось выполнить экспорт.',
  'usage.export.suggest.shortenRange': 'Сократить до {days} дней',
  'usage.export.suggest.split': 'Экспортировать в {parts} файлов CSV',
  'usage.user.currentAccount': 'Текущая учётная запись',
  'usage.table.cluster': 'Кластер',
  'usage.table.provider': 'Провайдер',
  'usage.table.deleted': 'Удалено',
  'usage.chart.cached': 'Кешированные',
  'usage.chart.uncached': 'Некешированные',
  'usage.chart.inputTokensCached':
    'Входные Token (кешированные/некешированные)',
  'usage.chart.moreGroups':
    'Ещё {count} элементов (всего {value} Token). Нажмите на столбец, чтобы увидеть все.',
  'usage.chart.apiKeyDetails': 'API-ключ',
  'usage.chart.groupCount': 'Всего: {count}',
  'usage.chart.searchModels': 'Поиск моделей',
  'usage.chart.searchUsers': 'Поиск пользователей',
  'usage.chart.searchApiKeys': 'Поиск API-ключей',
  'usage.chart.modelName': 'Имя модели',
  'usage.chart.userName': 'Имя пользователя',
  'usage.chart.apiKeyName': 'Имя ключа',
  'usage.chart.pageOf': 'Страница {page} из {total}',
  'usage.chart.previousPage': 'Предыдущая страница',
  'usage.chart.nextPage': 'Следующая страница',
  'usage.table.inputTokensCached': 'Кешированные входные Token',

  // --- Resource usage: shared metrics & units ---
  'usage.metric.tokens': 'Token',
  'usage.metric.input': 'Вход',
  'usage.metric.output': 'Выход',
  'usage.metric.gpuHours': 'GPU-часы',
  'usage.metric.runningTime': 'Время работы',
  'usage.metric.usage': 'Потребление',
  'usage.metric.gbDays': 'ГБ-дни',
  'usage.metric.gbHours': 'ГБ-часы',
  'usage.metric.activeUsers': 'Активные пользователи',
  'usage.metric.activeInstances': 'Активные инстансы',
  'usage.metric.activeStorage': 'Активное хранилище',
  'usage.metric.activeVolumes': 'Активные тома',
  'usage.metric.storageTypes': 'Типы хранилищ',
  'usage.metric.gpuHours.tip':
    'Время работы инстанса, взвешенное по количеству GPU: инстанс с N GPU, работающий H часов, считается как N × H GPU-часов. Равно часам инстансов, когда каждый инстанс использует один GPU.',
  'usage.metric.runningTime.tip':
    'Фактическое время работы экземпляра, независимо от числа занятых единиц: два часа работы — это 2 ч, держал он 1 карту или 8. Потребление — это же значение, взвешенное по числу единиц.',
  'usage.metric.usage.tip':
    'Время работы, взвешенное по числу тарифных единиц, которые занимал экземпляр: количество GPU для ускоренного экземпляра, число базовых единиц флейвора для CPU. В ячейке под числом показан его состав, а для экземпляра, у которого за период менялась конфигурация, — по строке на каждую конфигурацию.',
  'usage.metric.gbDays.tip':
    'Ёмкость хранилища, проинтегрированная по времени, в ГБ × дни: 10 ГБ в течение 5 дней = 50 ГБ-дней. (= ГБ-часы ÷ 24)',
  'usage.metric.gbHours.tip':
    'Ёмкость хранилища, проинтегрированная по времени, в ГБ × часы: 10 ГБ в течение 5 часов = 50 ГБ-часов.',

  // --- Resource usage: common table / labels ---
  'usage.common.noData': 'Нет данных',
  'usage.common.unknown': 'неизвестно',
  'usage.table.date': 'Дата',
  'usage.table.name': 'Имя',
  'usage.table.user': 'Пользователь',
  'usage.table.users': 'Пользователи',
  'usage.table.type': 'Тип',
  'usage.table.instance': 'Инстанс',
  'usage.table.resized': 'Конфигурация менялась',
  'usage.table.currentShape': 'Текущая',
  'usage.table.shapeAndMore': '{shape} и ещё {count}',
  'usage.table.instanceType': 'Тип инстанса',
  'usage.table.instanceTypes': 'Типы инстансов',
  'usage.table.instances': 'Инстансы',
  'usage.table.capacity': 'Ёмкость',
  'usage.export.tableNamed': 'Экспорт данных таблицы — {name}',

  // --- Summary tab ---
  'usage.summary.compute': 'Вычисления',
  'usage.summary.tokensOverTime': 'Token по времени',
  'usage.summary.usageOverTime': 'Потребление во времени',
  'usage.summary.gbDaysOverTime': 'ГБ-дни по времени',

  // --- Summary tab: limit-rejection stats ---
  'usage.summary.limits.total': 'Событий превышения лимита',
  'usage.summary.limits.rpm': 'RPM',
  'usage.summary.limits.tpm': 'TPM',
  'usage.summary.limits.concurrency': 'Конкурентного',
  'usage.summary.limits.weekly': 'Недельного',
  'usage.summary.limits.monthly': 'Месячного',
  'usage.summary.limits.overTime': 'Срабатывания лимитов',

  // --- Summary tab: rate limits ---
  'usage.rateLimits.title': 'Лимиты',
  'usage.rateLimits.resetsIn': 'Сброс через {time}',
  'usage.rateLimits.usageUnavailable':
    'Текущее потребление недоступно: rate limiting работает без общего Redis.',
  'usage.rateLimits.usageError': 'Текущее потребление временно недоступно.',
  'usage.rateLimits.rpm': 'RPM',
  'usage.rateLimits.tpm': 'TPM',
  'usage.rateLimits.weekly': 'Неделя',
  'usage.rateLimits.monthly': 'Месяц',
  'usage.rateLimits.rpmHint': 'Лимит запросов в минуту',
  'usage.rateLimits.tpmHint': 'Лимит токенов в минуту',
  'usage.rateLimits.weeklyHint': 'Недельный лимит токенов',
  'usage.rateLimits.monthlyHint': 'Месячный лимит токенов',
  'usage.rateLimits.concurrency.title': 'Одновременные запросы по моделям',
  'usage.rateLimits.concurrency.hint':
    'Сколько ваших запросов может одновременно выполняться на каждой модели. Лимит — администраторское переопределение для модели или дефолт деплоя; счётчик «выполняется», упёршийся в лимит, — источник отклонений «Too many concurrent requests». На администраторов лимит не действует.',
  'usage.rateLimits.concurrency.model': 'Модель',
  'usage.rateLimits.concurrency.running': 'Выполняется',
  'usage.rateLimits.resetButton': 'Сбросить',
  'usage.rateLimits.resetMonthlyAction': 'Сбросить месячный лимит',
  'usage.rateLimits.resetReasonPlaceholderAdmin':
    'Укажите причину сброса месячного лимита',
  'usage.rateLimits.resetConfirmTitle': 'Вы уверены?',
  'usage.rateLimits.resetQuotaLeft':
    'Осталось {count, plural, one {# сброс} few {# сброса} many {# сбросов} other {# сброса}} в этом периоде.',
  'usage.rateLimits.resetReasonPlaceholder':
    'Напишите, какой задачей вы занимаетесь',
  'usage.rateLimits.resetQuotaExhausted':
    'Лимит сбросов исчерпан в этом периоде, обновление {date}',
  'usage.rateLimits.resetSuccess': 'Лимит сброшен',
  // The decision model's rejection causes, as the dialog phrases them for
  // the user. The generic wording covers a confident refusal that named no
  // cause.
  'usage.rateLimits.resetRejected.tooVague':
    'Заявка отклонена: описание слишком общее — укажите конкретную задачу и проект',
  'usage.rateLimits.resetRejected.bypassAttempt':
    'Заявка отклонена: похоже на попытку обхода проверки — опишите реальную рабочую задачу',
  'usage.rateLimits.resetRejected.nonIT':
    'Заявка отклонена: задача не относится к ИТ-работам',
  'usage.rateLimits.resetRejected.gibberish':
    'Заявка отклонена: описание не распознано — напишите, какая у вас рабочая задача',
  'usage.rateLimits.resetRejected.generic':
    'Заявка отклонена — опишите конкретную рабочую задачу',
  'usage.rateLimits.resets.colLimit': 'Лимит',
  'usage.rateLimits.resets.colWorkType': 'Тип работы',
  'usage.rateLimits.resets.colRejectionReason': 'Причина отказа',
  'usage.rateLimits.resets.colDescription': 'Описание',
  'usage.rateLimits.resets.status': 'Статус',
  'usage.rateLimits.resets.statusApproved': 'Одобрено',
  'usage.rateLimits.resets.statusRejected': 'Отклонено',
  'usage.rateLimits.resets.statusAll': 'Все',
  'usage.rateLimits.workTypes.SoftwareDevelopment': 'Разработка ПО',
  'usage.rateLimits.workTypes.QA': 'Тестирование',
  'usage.rateLimits.workTypes.Data': 'Аналитика и данные',
  'usage.rateLimits.workTypes.Run': 'Инфраструктура и DevOps',
  'usage.rateLimits.workTypes.InfoSec': 'Информационная безопасность',
  'usage.rateLimits.workTypes.UIUX': 'UI/UX-дизайн',
  'usage.rateLimits.workTypes.Management': 'Управление проектами',
  'usage.rateLimits.workTypes.SupportServiceDesk': 'Техподдержка',
  'usage.rateLimits.workTypes.Unknown': 'Не определено',
  'usage.rateLimits.duration.days':
    '{count, plural, one {# день} few {# дня} many {# дней} other {# дня}}',
  'usage.rateLimits.duration.hours':
    '{count, plural, one {# час} few {# часа} many {# часов} other {# часа}}',
  'usage.rateLimits.duration.minutes':
    '{count, plural, one {# минута} few {# минуты} many {# минут} other {# минуты}}',
  'usage.rateLimits.duration.seconds':
    '{count, plural, one {# секунда} few {# секунды} many {# секунд} other {# секунды}}',
  'usage.rateLimits.noLimits': 'Лимиты не настроены.',
  'usage.rateLimits.table.noUsersFound':
    'Нет пользователей, подходящих под фильтры',
  'usage.rateLimits.table.noUsers': 'Пользователи не найдены',
  'usage.rateLimits.table.noUsersSubTitle':
    'В таблице перечислены все активные пользователи с их действующими лимитами.',

  // --- Limits tab: free-window badge ---
  'usage.rateLimits.freeActive': 'Свободное время',
  'usage.rateLimits.freeActiveHint':
    'Действует свободное окно деплоя: все запросы пропускаются, счётчики лимитов заморожены (статистика использования продолжается).',

  // --- Limits tab: deployment defaults (admin) ---
  'usage.deploymentDefaults.title': 'Дефолтные лимиты деплоя',
  'usage.deploymentDefaults.hint':
    'Дефолты для всех пользователей без собственной настройки. Изменения доезжают до шлюза на следующем проходе реконсилера (до минуты), без рестарта.',
  'usage.deploymentDefaults.rpm': 'Дефолтный RPM',
  'usage.deploymentDefaults.tpm': 'Дефолтный TPM',
  'usage.deploymentDefaults.monthly': 'Месячный бюджет токенов',
  'usage.deploymentDefaults.concurrency': 'Одновременные запросы на модель',
  'usage.deploymentDefaults.rpmHint':
    'Запросов в минуту для пользователей без собственной настройки. Пусто = наследовать значение из конфиг-файла сервера.',
  'usage.deploymentDefaults.tpmHint':
    'Токенов в минуту для пользователей без собственной настройки. Пусто = наследовать значение из конфиг-файла сервера.',
  'usage.deploymentDefaults.monthlyHint':
    'Месячный бюджет токенов для пользователей без собственной настройки. Пусто = дефолта нет (молча ограничивать каждый аккаунт бюджетом по умолчанию опасно).',
  'usage.deploymentDefaults.concurrencyHint':
    'Одновременных запросов на модель для пользователей без собственной настройки; 0 отключает лимит. Пусто = наследовать значение из конфиг-файла сервера.',
  'usage.deploymentDefaults.inheritPlaceholder': 'Наследуется',
  'usage.deploymentDefaults.inheritHint':
    'Пустое поле = наследовать значение из конфиг-файла сервера. Для одновременных запросов 0 = «без лимита».',
  'usage.deploymentDefaults.free': 'Свободное окно',
  'usage.deploymentDefaults.freeStart': 'Начало (ваше местное время)',
  'usage.deploymentDefaults.freeEnd': 'Конец (ваше местное время)',
  'usage.deploymentDefaults.freeDays': 'Полностью свободные дни',
  'usage.deploymentDefaults.freeDaysPlaceholder':
    'Нет — действует только ежедневное окно',
  'usage.deploymentDefaults.browserZoneHint':
    'Время показывается и выбирается в зоне вашего браузера, хранится в UTC. Дни следуют UTC; окно может переходить через полночь. Внутри окна все запросы пропускаются, счётчики лимитов замирают — статистика использования продолжается.',
  'usage.deploymentDefaults.save': 'Сохранить',
  'usage.deploymentDefaults.saved': 'Дефолтные лимиты деплоя сохранены',

  // --- GPU Instances / Storage filters ---
  'usage.filter.instance': 'Фильтр по инстансу',
  'usage.filter.storage': 'Фильтр по хранилищу',

  // --- Resource events ---
  'usage.events.resourceType': 'Тип ресурса',
  'usage.events.eventType': 'Тип события',
  'usage.events.resourceName': 'Фильтр по имени',
  'usage.events.col.time': 'Время',
  'usage.events.col.resource': 'Ресурс',
  'usage.events.col.event': 'Событие',
  'usage.events.col.message': 'Сообщение',
  'usage.events.resource.gpuInstance': 'GPU-инстанс',
  'usage.events.resource.cpuInstance': 'CPU-инстанс',
  'usage.events.type.created': 'Создан',
  'usage.events.type.deleted': 'Удалён',
  'usage.events.type.started': 'Запущен',
  'usage.events.type.stopped': 'Остановлен',
  'usage.events.type.updated': 'Обновлён',
  'usage.events.type.attached': 'Подключён',
  'usage.events.type.detached': 'Отключён',
  // Rate-limit rejections (resource type "limit"): every row is the same
  // kind of event — a limit tripping — the axis that tripped is the label.
  // The concrete window (per minute vs the rolling week) rides in the message.
  'usage.events.resource.limit': 'Лимит',
  'usage.events.type.limitRateRequests': 'Слишком много запросов',
  'usage.events.type.limitRateTokens': 'Слишком много токенов',
  'usage.events.type.limitConcurrency': 'Слишком много параллельных запросов',
  'usage.events.type.limitQuotaWeekly': 'Недельная квота токенов исчерпана',
  'usage.events.type.limitQuotaMonthly': 'Месячная квота токенов исчерпана',
  // Backend fallback for a limit axis this build does not enumerate yet.
  'usage.events.type.limitGeneric': 'Сработал лимит',
  // Hover tooltip on the name column: the creator's attribute-derived labels.
  'usage.events.tooltip.businessUnit': 'Бизнес Юнит',
  'usage.events.tooltip.department': 'Отдел',
  'usage.events.tooltip.profession': 'Профессия'
};
