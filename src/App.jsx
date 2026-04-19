import React, { useState, useEffect, useRef } from 'react'
import VideoBackground from './components/VideoBackground'
import Player from './components/Player'
import ChannelSwitcher from './components/ChannelSwitcher'
import { FaFacebookF, FaTwitter, FaYoutube, FaHeart, FaHome } from 'react-icons/fa'
import Pomodoro from './components/Pomodoro'
import Nature from './components/Nature'
import Crossfader from './components/Crossfader'
import FocusTutorial from './components/FocusTutorial'
import { CHANNELS, DEFAULT_CHANNEL } from './channelConfig'

const FOCUS_TUTORIAL_STORAGE_KEY = 'radiotedu-focus-tutorial-dismissed'

function readTutorialDismissed() {
  if (typeof window === 'undefined') return false

  try {
    return window.localStorage.getItem(FOCUS_TUTORIAL_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export default function App() {
  const [currentChannel, setCurrentChannel] = useState(DEFAULT_CHANNEL)
  const [showLove, setShowLove] = useState(false)
  const [showNatureSounds, setShowNatureSounds] = useState(false)
  const [crossfaderValue, setCrossfaderValue] = useState(50)
  const [tutorialDismissed, setTutorialDismissed] = useState(() => readTutorialDismissed())
  const [showTutorial, setShowTutorial] = useState(() => !readTutorialDismissed())
  const natureButtonRef = useRef(null)
  const pomodoroMobileRef = useRef(null)
  const pomodoroDesktopRef = useRef(null)
  const crossfaderMobileRef = useRef(null)
  const crossfaderDesktopRef = useRef(null)

  // Get current channel data
  const channel = CHANNELS[currentChannel]
  const currentBackground = import.meta.env.BASE_URL + channel.background
  const currentStreamUrl = channel.streamUrl
  const isImage = channel.isImage

  // Apply theme when channel changes
  useEffect(() => {
    document.documentElement.dataset.theme = channel.theme
  }, [currentChannel, channel.theme])

  // Auto hide love message after a few seconds
  useEffect(() => {
    if (!showLove) return
    const t = setTimeout(() => setShowLove(false), 3000)
    return () => clearTimeout(t)
  }, [showLove])

  const handleChannelChange = (channelId) => {
    setCurrentChannel(channelId)
  }

  const dismissTutorial = () => {
    setShowTutorial(false)
    setTutorialDismissed(true)

    try {
      window.localStorage.setItem(FOCUS_TUTORIAL_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors and keep the tutorial dismissible for the session.
    }
  }

  const reopenTutorial = () => {
    setShowTutorial(true)
  }

  const tutorialAnchors = {
    nature: [natureButtonRef],
    pomodoro: [pomodoroDesktopRef, pomodoroMobileRef],
    mixer: [crossfaderDesktopRef, crossfaderMobileRef]
  }

  return (
    <div className="relative h-dvh flex flex-col bg-bg-dark font-sans text-cream overflow-hidden">
      <VideoBackground mediaFile={currentBackground} isImage={isImage} focusPoint={channel.focusPoint} />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-bg-dark/60"></div>

      {/* Top header */}
      <header className="relative z-10 flex flex-col sm:flex-row sm:justify-between items-start gap-2 sm:gap-0 p-3 sm:p-6 flex-shrink-0">
        {/* Top left - channel switcher and controls */}
        <div className="flex flex-col items-start gap-2 max-w-[60%] sm:max-w-none">
          {/* Channel Switcher */}
          <ChannelSwitcher
            currentChannel={currentChannel}
            onChannelChange={handleChannelChange}
          />

          {/* Nature sounds button */}
          <button
            ref={natureButtonRef}
            onClick={() => setShowNatureSounds(true)}
            className="player-control text-xs sm:text-sm px-3 py-1"
            title="Add nature sounds">
            add nature sound
          </button>

          <Nature
            showNatureSounds={showNatureSounds}
            setShowNatureSounds={setShowNatureSounds}
            crossfaderValue={crossfaderValue}
          />
        </div>

        {/* Top right - social icons: absolute on mobile, normal flow on sm+ */}
        <div className="absolute top-4 right-4 sm:static sm:top-auto sm:right-auto flex flex-col items-end gap-1 sm:gap-2">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 text-lg sm:text-xl">
              <a href="https://facebook.com/radiotedu" target="_blank" rel="noreferrer" className="icon-glow">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com/radiotedu" target="_blank" rel="noreferrer" className="icon-glow">
                <FaTwitter />
              </a>
              <a href="https://youtube.com/radiotedu" target="_blank" rel="noreferrer" className="icon-glow">
                <FaYoutube />
              </a>
              <button
                type="button"
                onClick={() => setShowLove(true)}
                aria-label="We love you too"
                className="icon-glow focus:outline-none"
              >
                <FaHeart />
              </button>
            </div>


            {/* Homepage button */}
            <a href="https://radiotedu.com" target="_blank" rel="noreferrer"
              className="player-control flex items-center gap-2 text-sm"
              title="Visit RadioTEDU Homepage">
              <FaHome size={14} />
              <span className="hidden sm:inline">Home</span>
            </a>
          </div>
          {showLove && (
            <div className="mt-1 text-pink-300 text-[11px] sm:text-xs tracking-wide flex items-center gap-1 animate-pulse" style={{ textShadow: '0 0 6px rgba(255,192,203,0.7)' }}>
              <span className="inline-block">we love you too!</span>
              <span className="pulse-dot">❤</span>
            </div>
          )}

          {/* Beta notice - hidden on mobile */}
          <div className="hidden sm:block text-[11px] sm:text-sm leading-snug text-right opacity-90 max-w-[260px] font-mono">
            <div className="inline text-glow-subtle">Contact us for any recommendations! <a href="mailto:radio@tedu.edu.tr" className="underline hover:text-glow-ui">radio@tedu.edu.tr</a></div>
          </div>
        </div>
      </header>

      {/* Bottom player area */}
      <footer className="relative lg:absolute lg:bottom-0 lg:left-0 lg:right-0 z-10 p-3 sm:p-6 mt-auto flex-shrink-0">

        {/* Mobile/Tablet: Stack utilities ABOVE player - left aligned like player */}
        <div className="flex flex-col items-start gap-2 lg:hidden mb-2">
          {/* Pomodoro on top */}
          <div ref={pomodoroMobileRef} data-tutorial-anchor="pomodoro-mobile">
            <Pomodoro />
          </div>

          {/* Crossfader in middle - compact width like desktop */}
          <div ref={crossfaderMobileRef} className="w-full max-w-sm" data-tutorial-anchor="crossfader-mobile">
            <Crossfader
              crossfaderValue={crossfaderValue}
              setCrossfaderValue={setCrossfaderValue}
            />
          </div>
        </div>

        {/* Player and title at bottom */}
        <div className="mb-2 sm:mb-4 text-left flex items-center gap-3">
          <span className="text-cream font-heading text-xl sm:text-2xl">radiotedu / {channel.name.toLowerCase()}</span>
          <span className="text-gold text-sm sm:text-base font-sans animate-pulse">
            on-air
          </span>
        </div>
        <div className="mb-1 sm:mb-4 lg:mb-0">
          <Player crossfaderValue={crossfaderValue} streamUrl={currentStreamUrl} />
        </div>
      </footer>

      {/* Desktop only (1024px+): Fixed positioned utilities */}
      <div ref={crossfaderDesktopRef} className="hidden lg:block fixed bottom-4 left-1/2 transform -translate-x-1/2 z-20" data-tutorial-anchor="crossfader-desktop">
        <Crossfader
          crossfaderValue={crossfaderValue}
          setCrossfaderValue={setCrossfaderValue}
        />
      </div>

      <div ref={pomodoroDesktopRef} className="hidden lg:block fixed bottom-4 right-4 z-20" data-tutorial-anchor="pomodoro-desktop">
        <Pomodoro />
      </div>

      <FocusTutorial
        visible={showTutorial}
        dismissed={tutorialDismissed}
        onDismiss={dismissTutorial}
        onReopen={reopenTutorial}
        anchorRefs={tutorialAnchors}
      />

    </div>

  )
}    
