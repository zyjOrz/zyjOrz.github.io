'use client';

import { useState, type ReactNode } from 'react';
import { pad2 } from './format';

type Props = {
  index: string;
  selected: ReactNode;
  all: ReactNode;
  selectedCount: number;
  allCount: number;
  note?: ReactNode;
};

// The Publications panel, with a Selected / All switch in its navy bar. Both
// lists are rendered up front and only hidden, so the scroll reveal has already
// seen every paper (a list swapped in later would stay invisible). Selected
// shows first, and is all a visitor without JavaScript sees.
export default function PublicationsPanel({ index, selected, all, selectedCount, allCount, note }: Props) {
  const [showAll, setShowAll] = useState(false);

  const options = [
    { all: false, label: 'Selected' },
    { all: true, label: 'All' },
  ];

  return (
    <div className="panel" data-reveal="">
      <div className="panel-bar">
        <span className="panel-index" aria-hidden="true">
          {index}
        </span>
        <div className="panel-label pub-switch" role="group" aria-label="Papers to show">
          {options.map((option) => (
            <button
              key={option.label}
              type="button"
              className="pub-switch-option"
              aria-pressed={showAll === option.all}
              onClick={() => setShowAll(option.all)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="panel-count" aria-hidden="true">
          Nº {pad2(showAll ? allCount : selectedCount)}
        </span>
      </div>
      <div className="panel-body">
        <div hidden={showAll}>{selected}</div>
        <div hidden={!showAll}>{all}</div>
      </div>
      {note ? <p className="panel-note">{note}</p> : null}
    </div>
  );
}
