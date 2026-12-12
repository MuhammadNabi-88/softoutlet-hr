import { useState } from 'react';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { SEED_CANDIDATES, STAGES, type Candidate } from '../data/seed';

export default function Recruiting() {
  const [candidates, setCandidates] = useState<Candidate[]>(SEED_CANDIDATES);
  const lastStage = STAGES.length - 1;

  const move = (id: number, direction: 1 | -1) =>
    setCandidates((all) =>
      all.map((c) => {
        if (c.id !== id) return c;
        const index = STAGES.findIndex((s) => s.id === c.stage);
        return { ...c, stage: STAGES[Math.min(lastStage, Math.max(0, index + direction))].id };
      }),
    );

  return (
    <>
      <PageHeader title="Rekrutierung" subtitle={`${candidates.length} Bewerbungen in ${STAGES.length} Phasen. Verschiebe Kandidat:innen mit den Pfeilen.`} />
      <p className="demo-hint">Demo-Daten. Es werden keine echten Bewerberdaten gespeichert.</p>
      <div className="board">
        {STAGES.map((stage, si) => {
          const items = candidates.filter((c) => c.stage === stage.id);
          return (
            <section className="column" key={stage.id} aria-label={stage.label}>
              <header><h2>{stage.label}</h2><b>{items.length}</b></header>
              <div className="column-body">
                {items.map((c) => (
                  <article className="candidate" key={c.id}>
                    <b>{c.name}</b>
                    <p>{c.position}</p>
                    <small>{c.location}, {c.received}</small>
                    <div className="candidate-actions">
                      <button className="icon-btn" disabled={si === 0} onClick={() => move(c.id, -1)} aria-label={`${c.name} in die vorherige Phase verschieben`}><Icon name="left" size={16} /></button>
                      <button className="icon-btn" disabled={si === lastStage} onClick={() => move(c.id, 1)} aria-label={`${c.name} in die nächste Phase verschieben`}><Icon name="right" size={16} /></button>
                    </div>
                  </article>
                ))}
                {!items.length && <p className="empty">Keine Bewerbungen in dieser Phase.</p>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
