const rows = [
  ["Exibe vários destinos", "Entende a intenção"],
  ["Mesmo caminho para todos", "Jornada adaptada a cada pessoa"],
  ["Registra principalmente cliques", "Registra intenção, avanço e conversão"],
  ["Encaminha o visitante", "Entrega pedido, lead, reserva ou agendamento"],
  ["A pessoa decide sozinha", "A SOBE recomenda o próximo passo"],
] as const;

export function TraditionalComparison() {
  return (
    <section className="evolution-section virou-section">
      <div className="virou-container virou-narrow">
        <h2 className="section-title">Organizar links é útil. Conduzir decisões é melhor.</h2>
        <div className="evolution-list">
          {rows.map(([left, right]) => <div className="evolution-row" key={left}><p className="evolution-left">{left}</p><span className="evolution-divider" /><p className="evolution-right">{right}</p></div>)}
        </div>
        <p className="evolution-close">Você continua podendo usar botões e links. A diferença é que eles passam a fazer parte de uma jornada.</p>
      </div>
    </section>
  );
}
