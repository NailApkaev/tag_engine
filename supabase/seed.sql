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

insert into public.pages (title, description, url) values
  ('Матрица приоритизации инициатив', 'Помогает выбрать, какие инициативы запускать первыми при ограниченном бюджете и высокой неопределенности.', null),
  ('План масштабирования команды', 'Подходит для решений о росте команды, найме и перераспределении ответственности.', null),
  ('Аудит операционных рисков', 'Помогает найти слабые места процесса и снизить вероятность дорогих ошибок.', null),
  ('Карта автоматизации процессов', 'Показывает, какие повторяемые процессы стоит автоматизировать ради скорости и качества.', null),
  ('Сценарный план роста', 'Сравнивает несколько сценариев роста и помогает выбрать устойчивую стратегию.', null);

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
