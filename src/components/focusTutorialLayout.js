const VIEWPORT_PADDING = 12
const NOTE_IDS = ['nature', 'pomodoro', 'mixer']

const NOTE_COPY = {
  nature: 'add nature sounds',
  pomodoro: 'set pomodoro here',
  mixer: 'adjust music / nature'
}

const NOTE_ROTATIONS = {
  nature: '-1.4deg',
  pomodoro: '1.2deg',
  mixer: '-1deg'
}

const NOTE_SIZES = {
  nature: {
    desktop: { width: 148, height: 54 },
    mobile: { width: 138, height: 52 },
    compact: { width: 128, height: 50 }
  },
  pomodoro: {
    desktop: { width: 152, height: 54 },
    mobile: { width: 140, height: 52 },
    compact: { width: 132, height: 50 }
  },
  mixer: {
    desktop: { width: 166, height: 56 },
    mobile: { width: 154, height: 54 },
    compact: { width: 144, height: 52 }
  }
}

const NOTE_LAYOUTS = {
  nature: {
    desktop: {
      position: (rect) => ({ left: rect.left + rect.width + 18, top: rect.top - 6 }),
      startBias: { x: 0.08, y: 0.78 },
      endBias: { x: 0.16, y: 0.64 },
      curve: { c1x: 0.22, c1y: 0.12, c2x: 0.8, c2y: 0.9, bendY1: 10, bendY2: 8 }
    },
    mobile: {
      position: (rect, size) => ({ left: rect.left + rect.width + 10, top: rect.top - size.height + 8 }),
      startBias: { x: 0.08, y: 0.82 },
      endBias: { x: 0.18, y: 0.76 },
      curve: { c1x: 0.22, c1y: 0.08, c2x: 0.82, c2y: 0.92, bendY1: 8, bendY2: 10 }
    },
    compact: {
      position: (rect) => ({ left: rect.left + rect.width + 6, top: rect.top + 2 }),
      startBias: { x: 0.08, y: 0.84 },
      endBias: { x: 0.18, y: 0.78 },
      curve: { c1x: 0.2, c1y: 0.1, c2x: 0.84, c2y: 0.94, bendY1: 6, bendY2: 8 }
    }
  },
  pomodoro: {
    desktop: {
      position: (rect, size) => ({ left: rect.left - size.width + 52, top: rect.top - size.height - 24 }),
      startBias: { x: 0.86, y: 0.82 },
      endBias: { x: 0.48, y: 0.7 },
      curve: { c1x: 0.14, c1y: 0.16, c2x: 0.78, c2y: 0.9, bendX1: 2, bendY1: 4, bendX2: -12, bendY2: 8 }
    },
    mobile: {
      position: (rect, size) => ({ left: rect.left + 6, top: rect.top - size.height - 16 }),
      startBias: { x: 0.78, y: 0.82 },
      endBias: { x: 0.48, y: 0.68 },
      curve: { c1x: 0.2, c1y: 0.1, c2x: 0.7, c2y: 0.88, bendY1: 6, bendY2: 8 }
    },
    compact: {
      position: (rect, size) => ({ left: rect.left + 2, top: rect.top - size.height - 14 }),
      startBias: { x: 0.78, y: 0.82 },
      endBias: { x: 0.54, y: 0.64 },
      curve: { c1x: 0.18, c1y: 0.08, c2x: 0.66, c2y: 0.92, bendY1: 4, bendY2: 6 }
    }
  },
  mixer: {
    desktop: {
      position: (rect) => ({ left: rect.left + 20, top: rect.top - 74 }),
      startBias: { x: 0.56, y: 0.9 },
      endBias: { x: 0.58, y: 0.12 },
      curve: { c1x: 0.28, c1y: 0.1, c2x: 0.68, c2y: 0.88, bendX1: -10, bendY1: 8, bendX2: 4, bendY2: 6 }
    },
    mobile: {
      position: (rect, size) => ({ left: rect.left - 2, top: rect.top - size.height - 18 }),
      startBias: { x: 0.62, y: 0.88 },
      endBias: { x: 0.86, y: 0.2 },
      curve: { c1x: 0.24, c1y: 0.1, c2x: 0.78, c2y: 0.9, bendY1: 4, bendY2: 4 }
    },
    compact: (rect, size, viewport) => {
      const wideCompactControl = rect.width >= Math.min(viewport.width * 0.78, size.width + 116)

      if (wideCompactControl) {
        return {
          position: () => ({ left: rect.left + rect.width - size.width - 12, top: rect.top - size.height - 8 }),
          startBias: { x: 0.3, y: 0.9 },
          endBias: { x: 0.76, y: 0.2 },
          curve: { c1x: 0.34, c1y: 0.12, c2x: 0.6, c2y: 0.88, bendX1: -5, bendY1: 1, bendX2: 2, bendY2: 3 }
        }
      }

      return {
        position: () => ({ left: rect.left + 4, top: rect.top - size.height - 18 }),
        startBias: { x: 0.6, y: 0.9 },
        endBias: { x: 0.6, y: 0.48 },
        curve: { c1x: 0.24, c1y: 0.1, c2x: 0.64, c2y: 0.9, bendX1: -4, bendY1: 2, bendX2: -6, bendY2: 4 }
      }
    }
  }
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function getViewportSize() {
  if (typeof window === 'undefined') {
    return { width: 1366, height: 768 }
  }

  return {
    width: window.innerWidth,
    height: window.innerHeight
  }
}

function getViewportMode(viewport) {
  if (viewport.width < 460) return 'compact'
  if (viewport.width < 1024) return 'mobile'
  return 'desktop'
}

function getNoteSize(noteId, viewport) {
  return NOTE_SIZES[noteId][getViewportMode(viewport)]
}

export function createFallbackRect(anchorId, viewport) {
  if (anchorId === 'nature') {
    return { left: 20, top: 84, width: 124, height: 32 }
  }

  if (anchorId === 'pomodoro') {
    const width = viewport.width < 1024 ? 214 : 240
    const left = viewport.width < 1024 ? 20 : viewport.width - width - 28
    const top = viewport.height < 560 ? viewport.height - 172 : viewport.height - 148
    return { left, top, width, height: 76 }
  }

  const width = viewport.width < 1024 ? Math.min(viewport.width - 40, 320) : 350
  return {
    left: (viewport.width - width) / 2,
    top: viewport.height - 132,
    width,
    height: 64
  }
}

function getFirstUsableRect(refs) {
  const refList = Array.isArray(refs) ? refs : [refs]
  let fallbackRect = null

  for (const ref of refList) {
    const element = ref?.current
    if (!element) continue

    const rect = element.getBoundingClientRect()
    if (!fallbackRect) {
      fallbackRect = rect
    }

    const computed = window.getComputedStyle(element)
    const hidden = computed.display === 'none' || computed.visibility === 'hidden'

    if (!hidden && (rect.width > 0 || rect.height > 0)) {
      return rect
    }
  }

  return fallbackRect
}

export function getAnchorRect(anchorId, refs, viewport) {
  const liveRect = getFirstUsableRect(refs)

  if (!liveRect) {
    return createFallbackRect(anchorId, viewport)
  }

  if (liveRect.width === 0 && liveRect.height === 0 && liveRect.left === 0 && liveRect.top === 0) {
    return createFallbackRect(anchorId, viewport)
  }

  return liveRect
}

function getPoint(rect, bias) {
  return {
    x: rect.left + rect.width * bias.x,
    y: rect.top + rect.height * bias.y
  }
}

function createCurvePath(start, c1, c2, end) {
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)}, ${c2.x.toFixed(1)} ${c2.y.toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`
}

function buildArrowGeometry(start, end, curve, viewport) {
  const dx = end.x - start.x
  const dy = end.y - start.y
  const distance = Math.hypot(dx, dy) || 1
  const mode = getViewportMode(viewport)
  const tipLength = clamp(distance * (mode === 'desktop' ? 0.09 : 0.08), 7, mode === 'compact' ? 9 : 11)
  const spread = mode === 'desktop' ? 0.56 : 0.5

  const c1 = {
    x: start.x + dx * curve.c1x + (curve.bendX1 || 0),
    y: start.y + dy * curve.c1y + (curve.bendY1 || 0)
  }
  const c2 = {
    x: start.x + dx * curve.c2x + (curve.bendX2 || 0),
    y: start.y + dy * curve.c2y + (curve.bendY2 || 0)
  }
  const angle = Math.atan2(end.y - c2.y, end.x - c2.x)
  const tipA = {
    x: end.x - Math.cos(angle - spread) * tipLength,
    y: end.y - Math.sin(angle - spread) * tipLength
  }
  const tipB = {
    x: end.x - Math.cos(angle + spread) * tipLength,
    y: end.y - Math.sin(angle + spread) * tipLength
  }

  const companionStart = { x: start.x + 0.7, y: start.y - 0.4 }
  const companionC1 = { x: c1.x - 0.9, y: c1.y + 0.6 }
  const companionC2 = { x: c2.x + 0.8, y: c2.y - 0.5 }
  const companionEnd = { x: end.x - 0.5, y: end.y + 0.4 }

  return {
    mainPath: createCurvePath(start, c1, c2, end),
    companionPath: createCurvePath(companionStart, companionC1, companionC2, companionEnd),
    tipPaths: [
      `M ${tipA.x.toFixed(1)} ${tipA.y.toFixed(1)} L ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
      `M ${tipB.x.toFixed(1)} ${tipB.y.toFixed(1)} L ${end.x.toFixed(1)} ${end.y.toFixed(1)}`
    ]
  }
}

function getNoteLayout(anchorId, viewport, rect, size) {
  const layout = NOTE_LAYOUTS[anchorId][getViewportMode(viewport)]
  return typeof layout === 'function' ? layout(rect, size, viewport) : layout
}

export function resolveTutorialNotes(rects, viewport = getViewportSize()) {
  return NOTE_IDS.map((anchorId) => {
    const rect = rects[anchorId] || createFallbackRect(anchorId, viewport)
    const size = getNoteSize(anchorId, viewport)
    const layout = getNoteLayout(anchorId, viewport, rect, size)
    const initialPosition = layout.position(rect, size, viewport)
    const left = clamp(initialPosition.left, VIEWPORT_PADDING, viewport.width - size.width - VIEWPORT_PADDING)
    const top = clamp(initialPosition.top, VIEWPORT_PADDING, viewport.height - size.height - VIEWPORT_PADDING)
    const noteRect = { left, top, width: size.width, height: size.height }
    const start = getPoint(noteRect, layout.startBias)
    const end = getPoint(rect, layout.endBias)

    return {
      id: anchorId,
      label: NOTE_COPY[anchorId],
      left,
      top,
      width: size.width,
      height: size.height,
      rotate: NOTE_ROTATIONS[anchorId],
      target: end,
      arrow: buildArrowGeometry(start, end, layout.curve, viewport)
    }
  })
}
