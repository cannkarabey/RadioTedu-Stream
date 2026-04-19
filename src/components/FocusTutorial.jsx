import React, { useEffect, useState } from 'react'
import { getAnchorRect, getViewportSize, resolveTutorialNotes } from './focusTutorialLayout'

const NOTE_IDS = ['nature', 'pomodoro', 'mixer']

function measureNotes(anchorRefs) {
  const viewport = getViewportSize()
  const rects = Object.fromEntries(
    NOTE_IDS.map((anchorId) => [anchorId, getAnchorRect(anchorId, anchorRefs[anchorId], viewport)])
  )

  return resolveTutorialNotes(rects, viewport)
}

export default function FocusTutorial({ visible, dismissed, onDismiss, onReopen, anchorRefs }) {
  const [notes, setNotes] = useState(() => visible ? measureNotes(anchorRefs) : [])

  useEffect(() => {
    if (!visible) return undefined

    const updateNotes = () => {
      setNotes(measureNotes(anchorRefs))
    }

    updateNotes()

    window.addEventListener('resize', updateNotes)
    window.addEventListener('scroll', updateNotes, true)

    let resizeObserver = null
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(updateNotes)

      Object.values(anchorRefs)
        .flat()
        .forEach((ref) => {
          if (ref?.current) {
            resizeObserver.observe(ref.current)
          }
        })
    }

    return () => {
      window.removeEventListener('resize', updateNotes)
      window.removeEventListener('scroll', updateNotes, true)
      resizeObserver?.disconnect()
    }
  }, [visible, anchorRefs])

  return (
    <>
      {visible && notes.length > 0 && (
        <section className="focus-tutorial-layer" aria-label="Focus tutorial">
          <svg className="focus-tutorial-arrows" viewBox={`0 0 ${getViewportSize().width} ${getViewportSize().height}`} preserveAspectRatio="none" aria-hidden="true">
            {notes.map((note) => (
              <g key={note.id}>
                <path d={note.arrow.companionPath} className="focus-tutorial-arrow-sketch" />
                <path d={note.arrow.mainPath} className="focus-tutorial-arrow-path" />
                {note.arrow.tipPaths.map((tipPath, index) => (
                  <path key={`${note.id}-tip-${index}`} d={tipPath} className="focus-tutorial-arrow-tip" />
                ))}
              </g>
            ))}
          </svg>

          {notes.map((note, index) => (
            <div
              key={note.id}
              className="focus-tutorial-note"
              style={{
                left: `${note.left}px`,
                top: `${note.top}px`,
                width: `${note.width}px`,
                '--note-rotate': note.rotate,
                animationDelay: `${index * 120}ms`
              }}
            >
              <span className="focus-tutorial-note-text">{note.label}</span>
            </div>
          ))}

          <div className="focus-tutorial-controls">
            <button
              type="button"
              className="focus-tutorial-dismiss"
              onClick={onDismiss}
            >
              Got it
            </button>
          </div>
        </section>
      )}

      {!visible && dismissed && (
        <button
          type="button"
          className="focus-tutorial-reopen"
          aria-label="Reopen tutorial"
          title="Reopen tutorial"
          onClick={onReopen}
        >
          ?
        </button>
      )}
    </>
  )
}
