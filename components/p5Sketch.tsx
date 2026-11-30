import dynamic from 'next/dynamic'

// Will only import `react-p5` on client-side
const Sketch = dynamic(() => {
    return import('react-p5').then((mod) => {
        return mod.default
    })
}, {
    ssr: false,
})

type Handler = (...args: any[]) => void;

interface P5SketchProps {
    setup: Handler;
    draw?: Handler;
    mousePressed?: Handler;
    mouseDragged?: Handler;
    mouseMoved?: Handler;
    keyPressed?: Handler;
}

export default function P5Sketch({ setup, draw, mousePressed, mouseDragged, mouseMoved, keyPressed }: P5SketchProps) {
    return <div style={{ borderStyle: "solid", borderWidth: "2px" }}>
        <Sketch setup={setup} draw={draw} mousePressed={mousePressed} mouseDragged={mouseDragged} mouseMoved={mouseMoved} 
            keyPressed={keyPressed}
        />
    </div>
} 