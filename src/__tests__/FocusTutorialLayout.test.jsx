import { describe, it, expect } from 'vitest'
import { resolveTutorialNotes } from '../components/focusTutorialLayout'

describe('Focus tutorial layout', () => {
  it('uses offset desktop placements so notes do not sit directly on top of controls', () => {
    const viewport = { width: 1280, height: 900 }
    const rects = {
      nature: { left: 24, top: 60, width: 120, height: 32 },
      pomodoro: { left: 1028, top: 640, width: 252, height: 150 },
      mixer: { left: 470, top: 694, width: 340, height: 84 }
    }

    const notes = resolveTutorialNotes(rects, viewport)
    const byId = Object.fromEntries(notes.map((note) => [note.id, note]))

    expect(byId.nature.left).toBeGreaterThan(rects.nature.left + rects.nature.width)
    expect(byId.pomodoro.left + byId.pomodoro.width).toBeLessThan(rects.pomodoro.left + rects.pomodoro.width - 28)
    expect(byId.mixer.top + byId.mixer.height).toBeLessThan(rects.mixer.top)
    expect(
      Math.abs((byId.mixer.left + byId.mixer.width / 2) - (rects.mixer.left + rects.mixer.width / 2))
    ).toBeGreaterThan(24)
  })

  it('keeps all notes inside small viewports while staying above the mobile controls', () => {
    const viewport = { width: 390, height: 844 }
    const rects = {
      nature: { left: 16, top: 60, width: 118, height: 32 },
      pomodoro: { left: 24, top: 612, width: 214, height: 40 },
      mixer: { left: 24, top: 676, width: 214, height: 40 }
    }

    const notes = resolveTutorialNotes(rects, viewport)
    const byId = Object.fromEntries(notes.map((note) => [note.id, note]))

    notes.forEach((note) => {
      expect(note.left).toBeGreaterThanOrEqual(12)
      expect(note.top).toBeGreaterThanOrEqual(12)
      expect(note.left + note.width).toBeLessThanOrEqual(viewport.width - 12)
      expect(note.top + note.height).toBeLessThanOrEqual(viewport.height - 12)
    })

    expect(byId.pomodoro.top + byId.pomodoro.height).toBeLessThan(rects.pomodoro.top)
    expect(byId.mixer.top + byId.mixer.height).toBeLessThan(rects.mixer.top)
  })

  it('keeps the compact nature note clear of the top dismiss chip zone', () => {
    const viewport = { width: 390, height: 844 }
    const rects = {
      nature: { left: 12, top: 44, width: 98, height: 30 },
      pomodoro: { left: 20, top: 560, width: 214, height: 40 },
      mixer: { left: 10, top: 642, width: 360, height: 84 }
    }

    const notes = resolveTutorialNotes(rects, viewport)
    const nature = notes.find((note) => note.id === 'nature')
    const dismissZone = { left: 148, top: 8, right: 242, bottom: 44 }

    const overlapsDismissZone = !(
      nature.left + nature.width <= dismissZone.left ||
      nature.left >= dismissZone.right ||
      nature.top + nature.height <= dismissZone.top ||
      nature.top >= dismissZone.bottom
    )

    expect(overlapsDismissZone).toBe(false)
  })

  it('targets the pomodoro timer body instead of the close button cluster on mobile', () => {
    const viewport = { width: 390, height: 844 }
    const rects = {
      nature: { left: 12, top: 44, width: 98, height: 30 },
      pomodoro: { left: 18, top: 520, width: 238, height: 138 },
      mixer: { left: 10, top: 674, width: 360, height: 84 }
    }

    const notes = resolveTutorialNotes(rects, viewport)
    const pomodoro = notes.find((note) => note.id === 'pomodoro')

    expect(pomodoro.target.x).toBeLessThan(rects.pomodoro.left + rects.pomodoro.width - 72)
    expect(pomodoro.target.y).toBeGreaterThan(rects.pomodoro.top + rects.pomodoro.height * 0.46)
  })

  it('keeps the compact mixer arrow short and aimed near the center of the compact control', () => {
    const viewport = { width: 390, height: 844 }
    const rects = {
      nature: { left: 12, top: 44, width: 98, height: 30 },
      pomodoro: { left: 20, top: 620, width: 214, height: 40 },
      mixer: { left: 10, top: 684, width: 214, height: 40 }
    }

    const notes = resolveTutorialNotes(rects, viewport)
    const mixer = notes.find((note) => note.id === 'mixer')

    expect(mixer.target.x).toBeLessThan(rects.mixer.left + rects.mixer.width - 44)
    expect(mixer.target.x).toBeGreaterThan(rects.mixer.left + rects.mixer.width * 0.35)
    expect(mixer.top + mixer.height).toBeLessThan(rects.mixer.top - 6)
  })

  it('separates compact pomodoro and mixer notes when the mobile controls stack tightly', () => {
    const viewport = { width: 390, height: 844 }
    const rects = {
      nature: { left: 12, top: 44, width: 98, height: 30 },
      pomodoro: { left: 14, top: 592, width: 214, height: 40 },
      mixer: { left: 10, top: 648, width: 360, height: 84 }
    }

    const notes = resolveTutorialNotes(rects, viewport)
    const pomodoro = notes.find((note) => note.id === 'pomodoro')
    const mixer = notes.find((note) => note.id === 'mixer')

    const overlaps = !(
      pomodoro.left + pomodoro.width <= mixer.left ||
      pomodoro.left >= mixer.left + mixer.width ||
      pomodoro.top + pomodoro.height <= mixer.top ||
      pomodoro.top >= mixer.top + mixer.height
    )

    expect(overlaps).toBe(false)
    expect(mixer.left).toBeGreaterThan(pomodoro.left + 48)
    expect(mixer.target.x).toBeGreaterThan(rects.mixer.left + rects.mixer.width * 0.55)
  })
})
