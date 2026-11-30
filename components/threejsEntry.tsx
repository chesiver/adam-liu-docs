import { Card } from '@mui/material';
import { Dispatch, MutableRefObject, SetStateAction, useEffect, useRef, useState } from 'react';
import { WebGLRenderer } from 'three';

interface ThreejsEntryProps {
    render: (mountRef: MutableRefObject<HTMLDivElement>, setInfo: Dispatch<SetStateAction<string>>) => Promise<WebGLRenderer> | WebGLRenderer;
}

export default function ThreejsEntry(props: ThreejsEntryProps) {

    const mountRef = useRef<HTMLDivElement>({} as HTMLDivElement);
    const [info, setInfo] = useState('');

    useEffect(() => {
        const mount = mountRef.current;
        let cancelled = false;
        let renderer: WebGLRenderer | undefined;
        (async () => {
            renderer = await props.render(mountRef, setInfo);
            // The effect may be cleaned up (modal closed, StrictMode) while render is pending
            if (!cancelled) {
                mount.appendChild(renderer.domElement);
            }
        })();
        return () => {
            cancelled = true;
            renderer?.domElement.remove();
        }
    }, []);

    return <div tabIndex={0} style={{ width: '100%' }} ref={mountRef}>
        <Card variant='outlined' sx={{ position: 'absolute', color: 'black', left: '5px', userSelect: 'none' }}>{info}</Card>
    </div>
}