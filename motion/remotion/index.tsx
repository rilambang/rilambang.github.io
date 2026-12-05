import React from 'react'
import { Composition, registerRoot } from 'remotion'
import { Clip, FPS, type Motion } from './kit'
import names from './one-phone-two-names'
import sheet from './the-sheet-that-measured-itself'
import touch from './a-view-that-ignores-taps-ignores-scrolls'
import dashboard from './half-a-day-to-build-a-week-to-listen'

const all: Motion[] = [...names, ...sheet, ...touch, ...dashboard]

registerRoot(() => (
  <>
    {all.map((m) => (
      <Composition key={m.id} id={m.id} component={() => <Clip m={m} />} width={1080} height={720} fps={FPS} durationInFrames={m.sec * FPS} />
    ))}
  </>
))
