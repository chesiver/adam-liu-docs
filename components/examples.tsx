'use client'

// MDX pages are server components, so they can't pass functions as props, and
// these demos only work in the browser. Each demo is bound to its callbacks
// here and loaded on the client only.
import dynamic from 'next/dynamic'
import FullscreenThreejs from './fullscreenThreejs'
import P5Sketch from './p5Sketch'

export const OrbitControlsDemo = dynamic(async () => {
    const { default: render } = await import('../threejs/orbit-controls')
    return function Demo() {
        return <FullscreenThreejs render={render} />
    }
}, { ssr: false })

export const TrackballControlsDemo = dynamic(async () => {
    const { default: render } = await import('../threejs/trackball-controls')
    return function Demo() {
        return <FullscreenThreejs render={render} />
    }
}, { ssr: false })

export const PointlockControlsDemo = dynamic(async () => {
    const { default: render } = await import('../threejs/pointlock-controls')
    return function Demo() {
        return <FullscreenThreejs render={render} />
    }
}, { ssr: false })

export const HemisphereLightDemo = dynamic(async () => {
    const { default: render } = await import('../threejs/hemisphere-light')
    return function Demo() {
        return <FullscreenThreejs render={render} />
    }
}, { ssr: false })

export const PhysicalLightDemo = dynamic(async () => {
    const { default: render } = await import('../threejs/physical-light')
    return function Demo() {
        return <FullscreenThreejs render={render} />
    }
}, { ssr: false })

export const AmmoClothDemo = dynamic(async () => {
    const { default: render } = await import('../threejs/ammo-cloth')
    return function Demo() {
        return <FullscreenThreejs render={render} />
    }
}, { ssr: false })

export const OptimalSpeedDemo = dynamic(async () => {
    const { setup, draw, mousePressed, mouseDragged, keyPressed } = await import('../p5/optimal-speed/main')
    return function Demo() {
        return <P5Sketch setup={setup} draw={draw} mousePressed={mousePressed} mouseDragged={mouseDragged} keyPressed={keyPressed} />
    }
}, { ssr: false })

export const RoofDesignDemo = dynamic(async () => {
    const { setup, draw, mouseMoved } = await import('../p5/roof-design/main')
    return function Demo() {
        return <P5Sketch setup={setup} draw={draw} mouseMoved={mouseMoved} />
    }
}, { ssr: false })

export const EchartsTreeDemo = dynamic(() => {
    return import('./echartsTree')
}, { ssr: false })
