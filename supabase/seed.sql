truncate table public.page_tags, public.pages, public.tags restart identity cascade;

insert into public.tags (slug, name, aliases, is_popular) values
  ('strategy', 'Стратегия', array['strategy', 'strategic', 'планирование'], true),
  ('team', 'Команда', array['team', 'people', 'люди'], true),
  ('growth', 'Рост', array['growth', 'scale', 'масштабирование'], true),
  ('risk', 'Риск', array['risk', 'uncertainty', 'неопределенность'], true),
  ('budget', 'Бюджет', array['budget', 'cost', 'деньги'], false),
  ('speed', 'Скорость', array['speed', 'fast', 'быстро'], false),
  ('quality', 'Качество', array['quality', 'reliability', 'надежность'], false),
  ('automation', 'Автоматизация', array['automation', 'process', 'процессы'], false);

insert into public.pages (title, description, content, url) values
  (
    'Матрица приоритизации инициатив',
    'Помогает выбрать, какие инициативы запускать первыми при ограниченном бюджете и высокой неопределенности.',
    'Используйте матрицу, чтобы сравнить инициативы по влиянию, стоимости, рискам и скорости реализации. Подходит для команд, которым нужно быстро согласовать приоритеты и не распылять бюджет.',
    null
  ),
  (
    'План масштабирования команды',
    'Подходит для решений о росте команды, найме и перераспределении ответственности.',
    'Помогает определить, какие роли нужны команде, где есть перегрузка и какие зоны ответственности стоит перераспределить перед новым этапом роста.',
    null
  ),
  (
    'Аудит операционных рисков',
    'Помогает найти слабые места процесса и снизить вероятность дорогих ошибок.',
    'Пошаговый разбор процесса: где возникают задержки, ошибки, ручные операции и зависимость от отдельных людей. Результат - список рисков и действий по снижению ущерба.',
    null
  ),
  (
    'Карта автоматизации процессов',
    'Показывает, какие повторяемые процессы стоит автоматизировать ради скорости и качества.',
    'Соберите повторяемые операции, оцените частоту, стоимость ошибки и сложность внедрения. Карта помогает выбрать автоматизацию с максимальным эффектом.',
    null
  ),
  (
    'Сценарный план роста',
    'Сравнивает несколько сценариев роста и помогает выбрать устойчивую стратегию.',
    'Опишите базовый, осторожный и агрессивный сценарии роста. Для каждого сценария зафиксируйте ресурсы, риски, контрольные метрики и условия остановки.',
    null
  );

insert into public.page_tags (page_id, tag_id)
select p.id, t.id
from public.pages p
join public.tags t on t.slug in ('strategy', 'budget', 'risk')
where p.title = 'Матрица приоритизации инициатив';

insert into public.page_tags (page_id, tag_id)
select p.id, t.id
from public.pages p
join public.tags t on t.slug in ('team', 'growth', 'quality')
where p.title = 'План масштабирования команды';

insert into public.page_tags (page_id, tag_id)
select p.id, t.id
from public.pages p
join public.tags t on t.slug in ('risk', 'quality', 'automation')
where p.title = 'Аудит операционных рисков';

insert into public.page_tags (page_id, tag_id)
select p.id, t.id
from public.pages p
join public.tags t on t.slug in ('automation', 'speed', 'quality')
where p.title = 'Карта автоматизации процессов';

insert into public.page_tags (page_id, tag_id)
select p.id, t.id
from public.pages p
join public.tags t on t.slug in ('strategy', 'growth', 'risk')
where p.title = 'Сценарный план роста';
