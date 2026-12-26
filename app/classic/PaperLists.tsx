'use client';

import { useState, type ReactNode } from 'react';

// The Research heading with a "Selected / All" switch on its right, and the
// matching list of papers below. Both lists arrive already rendered; Selected
// shows first (and is all a visitor without JavaScript sees).
export default function PaperLists({ selected, all }: { selected: ReactNode; all: ReactNode }) {
  const [showAll, setShowAll] = useState(false);

  const option = (value: boolean, label: string) => (
    <button
      type="button"
      className="classic-filter-option"
      aria-pressed={showAll === value}
      onClick={() => setShowAll(value)}
    >
      {label}
    </button>
  );

  return (
    <>
      <div className="classic-research-head">
        <h2 id="classic-research">Research</h2>
        <div className="classic-filter" role="group" aria-label="Papers to show">
          {option(false, 'Selected')}
          <span className="classic-bar" aria-hidden="true">
            /
          </span>
          {option(true, 'All')}
        </div>
      </div>
      <p className="classic-lead">* denotes equal contribution.</p>
      <div className="classic-papers">{showAll ? all : selected}</div>
    </>
  );
}
