-- Calcula puntos de todas las predicciones de un partido
-- 3 pts: marcador exacto | 1 pt: acierta ganador/empate | 0 pts: falla

create or replace function calculate_match_points(match_id_input uuid)
returns void as $$
declare
  m record;
begin
  select home_score, away_score into m from matches where id = match_id_input;

  if m.home_score is null or m.away_score is null then
    return; -- partido aún no tiene resultado
  end if;

  update predictions
  set points = case
    when home_score_pred = m.home_score and away_score_pred = m.away_score then 3
    when sign(home_score_pred - away_score_pred) = sign(m.home_score - m.away_score) then 1
    else 0
  end
  where match_id = match_id_input;
end;
$$ language plpgsql;

-- Se ejecuta automáticamente al cargar el resultado de un partido
create or replace function trigger_calculate_points()
returns trigger as $$
begin
  if new.home_score is not null and new.away_score is not null then
    perform calculate_match_points(new.id);
  end if;
  return new;
end;
$$ language plpgsql;

create trigger on_match_result_updated
after update of home_score, away_score on matches
for each row
execute function trigger_calculate_points();

-- Vista de tabla de posiciones por quiniela (usar en StandingsTable)
create or replace view standings as
select
  p.pool_id,
  p.id as player_id,
  p.display_name,
  coalesce(sum(pr.points), 0) as total_points,
  count(*) filter (where pr.points = 3) as exact_hits,
  rank() over (partition by p.pool_id order by coalesce(sum(pr.points), 0) desc) as position
from players p
left join predictions pr on pr.player_id = p.id
group by p.pool_id, p.id, p.display_name;
