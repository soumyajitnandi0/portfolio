declare module 'react-simple-typewriter' {
    export interface TypewriterProps {
        words: string[];
        loop?: number | boolean;
        cursor?: boolean;
        cursorStyle?: string;
        typeSpeed?: number;
        deleteSpeed?: number;
        delaySpeed?: number;
        onLoopDone?: () => void;
        onType?: (count: number) => void;
    }
    export const Typewriter: React.FC<TypewriterProps>;
    export const useTypewriter: (props: TypewriterProps) => { text: string; count: number; isType: boolean; isDelete: boolean; isDelay: boolean; isDone: boolean };
}
