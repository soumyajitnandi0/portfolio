'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, PanInfo, useMotionValue, useTransform } from 'motion/react';
import React, { JSX } from 'react';
import { FiFileText } from 'react-icons/fi';

export interface CarouselItem {
    title: string;
    description: string;
    id: number;
    icon?: React.ReactNode;
    image?: string;
    url?: string;
}

export interface CarouselProps {
    items?: CarouselItem[];
    itemWidth?: number; // Width of individual items
    autoplay?: boolean;
    autoplayDelay?: number;
    pauseOnHover?: boolean;
    loop?: boolean;
    round?: boolean;
    fullWidth?: boolean;
}

const DEFAULT_ITEMS: CarouselItem[] = [
    {
        title: 'Text Animations',
        description: 'Cool text animations for your projects.',
        id: 1,
        icon: <FiFileText className="h-[16px] w-[16px] text-white" />
    },
    // ... other defaults
];

const DRAG_BUFFER = 0;
const VELOCITY_THRESHOLD = 500;
const GAP = 16;
const SPRING_OPTIONS = { type: 'spring' as const, stiffness: 300, damping: 30 };

interface CarouselItemProps {
    item: CarouselItem;
    index: number;
    itemWidth: number;
    round: boolean;
    trackItemOffset: number;
    centerOffset: number;
    disableRotation: boolean;
    x: any;
    transition: any;
}

function CarouselItem({ item, index, itemWidth, round, trackItemOffset, centerOffset, disableRotation, x, transition }: CarouselItemProps) {
    const range = [
        -(index + 1) * trackItemOffset + centerOffset,
        -index * trackItemOffset + centerOffset,
        -(index - 1) * trackItemOffset + centerOffset
    ];
    const outputRange = [90, 0, -90];
    const rotateY = useTransform(x, range, outputRange, { clamp: false });

    // If rotation is disabled, we force 0
    const effectiveRotateY = disableRotation ? 0 : rotateY;

    const handleClick = () => {
        if (item.url) window.open(item.url, '_blank', 'noopener,noreferrer');
    };

    return (
        <motion.div
            key={`${item?.id ?? index}-${index}`}
            className={`relative shrink-0 flex flex-col ${round
                ? 'items-center justify-center text-center bg-[#060010] border-0'
                : disableRotation
                    ? 'items-start justify-between bg-[#1a1c16] border border-[#dde1d1]/10 rounded-[12px]' // Similar style, just different layout hints if needed
                    : 'items-start justify-between bg-[#1a1c16] border border-[#dde1d1]/10 rounded-[12px]'
                } overflow-hidden cursor-grab active:cursor-grabbing hover:border-[#b1c73a]/50 transition-colors`}
            style={{
                width: itemWidth,
                height: round ? itemWidth : '100%',
                rotateY: effectiveRotateY,
                ...(round && { borderRadius: '50%' })
            }}
            transition={transition}
            onClick={handleClick}
        >
            <div className={`w-full ${round ? 'p-0 m-0' : ''} flex-grow relative overflow-hidden`}>
                {item.image ? (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                    <div className="mb-4 p-5">
                        <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#060010]">
                            {item.icon}
                        </span>
                    </div>
                )}
            </div>
            <div className="p-5 w-full bg-[#1a1c16]">
                <div className="mb-1 font-black text-lg text-[#dde1d1]">{item.title}</div>
                <p className="text-sm text-[#dde1d1]/70 line-clamp-2">{item.description}</p>
            </div>
        </motion.div>
    );
}

export default function Carousel({
    items = DEFAULT_ITEMS,
    itemWidth = 300,
    autoplay = false,
    autoplayDelay = 3000,
    pauseOnHover = false,
    loop = false,
    round = false,
    fullWidth = false
}: CarouselProps): JSX.Element {
    const [containerWidth, setContainerWidth] = useState<number>(0);

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                setContainerWidth(entry.contentRect.width);
            }
        });
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, []);

    // If fullWidth is enabled, we use the container's width as the item width.
    // Fallback to itemWidth if containerWidth is 0 (initial render) to avoid invalid math, 
    // though visually it might be handled by hiding until ready if strict.
    const effectiveItemWidth = fullWidth && containerWidth > 0 ? containerWidth : itemWidth;

    // If fullWidth, we might want 0 gap to render a true full-width slider
    const effectiveGap = fullWidth ? 0 : GAP;

    const trackItemOffset = effectiveItemWidth + effectiveGap;

    const itemsForRender = useMemo(() => {
        if (!loop) return items;
        if (items.length === 0) return [];
        return [items[items.length - 1], ...items, items[0]];
    }, [items, loop]);

    const [position, setPosition] = useState<number>(loop ? 1 : 0);
    const x = useMotionValue(0);
    // const [containerWidth, setContainerWidth] = useState<number>(0); // Moved up
    const [isHovered, setIsHovered] = useState<boolean>(false);
    const [isJumping, setIsJumping] = useState<boolean>(false);
    const [isAnimating, setIsAnimating] = useState<boolean>(false);

    useEffect(() => {
        if (pauseOnHover && containerRef.current) {
            const container = containerRef.current;
            const handleMouseEnter = () => setIsHovered(true);
            const handleMouseLeave = () => setIsHovered(false);
            container.addEventListener('mouseenter', handleMouseEnter);
            container.addEventListener('mouseleave', handleMouseLeave);
            return () => {
                container.removeEventListener('mouseenter', handleMouseEnter);
                container.removeEventListener('mouseleave', handleMouseLeave);
            };
        }
    }, [pauseOnHover]);

    useEffect(() => {
        if (!autoplay || itemsForRender.length <= 1) return undefined;
        if (pauseOnHover && isHovered) return undefined;

        const timer = setInterval(() => {
            setPosition(prev => Math.min(prev + 1, itemsForRender.length - 1));
        }, autoplayDelay);

        return () => clearInterval(timer);
    }, [autoplay, autoplayDelay, isHovered, pauseOnHover, itemsForRender.length]);

    // Center the active item
    const centerOffset = (containerWidth - effectiveItemWidth) / 2;

    useEffect(() => {
        const startingPosition = loop ? 1 : 0;
        setPosition(startingPosition);
        x.set(-(startingPosition * trackItemOffset) + centerOffset);
    }, [items.length, loop, trackItemOffset, x, centerOffset]);

    // Sync x when container resizes or position changes
    useEffect(() => {
        // Don't animate if jumping (loop reset)
        if (isJumping) return;
        // animate handled by prop
    }, [containerWidth, position, centerOffset]);


    useEffect(() => {
        if (!loop && position > itemsForRender.length - 1) {
            setPosition(Math.max(0, itemsForRender.length - 1));
        }
    }, [itemsForRender.length, loop, position]);

    const effectiveTransition = isJumping ? { duration: 0 } : SPRING_OPTIONS;

    const handleAnimationStart = () => {
        setIsAnimating(true);
    };

    const handleAnimationComplete = () => {
        if (!loop || itemsForRender.length <= 1) {
            setIsAnimating(false);
            return;
        }
        const lastCloneIndex = itemsForRender.length - 1;

        if (position === lastCloneIndex) {
            setIsJumping(true);
            const target = 1;
            setPosition(target);
            requestAnimationFrame(() => {
                setIsJumping(false);
                setIsAnimating(false);
            });
            return;
        }

        if (position === 0) {
            setIsJumping(true);
            const target = items.length;
            setPosition(target);

            requestAnimationFrame(() => {
                setIsJumping(false);
                setIsAnimating(false);
            });
            return;
        }

        setIsAnimating(false);
    };

    const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo): void => {
        const { offset, velocity } = info;
        const direction =
            offset.x < -DRAG_BUFFER || velocity.x < -VELOCITY_THRESHOLD
                ? 1
                : offset.x > DRAG_BUFFER || velocity.x > VELOCITY_THRESHOLD
                    ? -1
                    : 0;

        if (direction === 0) {
            return;
        };

        setPosition(prev => {
            const next = prev + direction;
            const max = itemsForRender.length - 1;
            return Math.max(0, Math.min(next, max));
        });
    };

    const dragProps = loop
        ? {}
        : {
            dragConstraints: {
                left: -trackItemOffset * Math.max(itemsForRender.length - 1, 0) + centerOffset,
                right: centerOffset
            }
        };

    const activeIndex =
        items.length === 0 ? 0 : loop ? (position - 1 + items.length) % items.length : Math.min(position, items.length - 1);

    return (
        <div
            ref={containerRef}
            className={`relative overflow-hidden p-4 w-full ${round ? 'rounded-full border border-white' : 'border-y border-[#dde1d1]/10'
                }`}
            style={{
                height: round ? effectiveItemWidth : undefined,
            }}
        >
            <motion.div
                className="flex"
                drag={isAnimating ? false : 'x'}
                {...dragProps}
                style={{
                    width: effectiveItemWidth,
                    gap: `${effectiveGap}px`,
                    perspective: 1000,
                    perspectiveOrigin: `${position * trackItemOffset + effectiveItemWidth / 2}px 50%`,
                    x
                }}
                onDragEnd={handleDragEnd}
                animate={{ x: -(position * trackItemOffset) + centerOffset }}
                transition={effectiveTransition}
                onAnimationStart={handleAnimationStart}
                onAnimationComplete={handleAnimationComplete}
            >
                {itemsForRender.map((item, index) => (
                    <CarouselItem
                        key={`${item?.id ?? index}-${index}`}
                        item={item}
                        index={index}
                        itemWidth={effectiveItemWidth}
                        round={round}
                        trackItemOffset={trackItemOffset}
                        centerOffset={centerOffset}
                        disableRotation={fullWidth}
                        x={x}
                        transition={effectiveTransition}
                    />
                ))}
            </motion.div>
            <div className={`flex w-full justify-center ${round ? 'absolute z-20 bottom-12 left-1/2 -translate-x-1/2' : ''}`}>
                <div className="mt-8 flex w-[150px] justify-between px-8">
                    {items.map((_, index) => (
                        <motion.div
                            key={index}
                            className={`h-2 w-2 rounded-full cursor-pointer transition-colors duration-150 ${activeIndex === index
                                ? round
                                    ? 'bg-white'
                                    : 'bg-[#b1c73a]'
                                : round
                                    ? 'bg-[#555]'
                                    : 'bg-[#b1c73a]/30'
                                }`}
                            animate={{
                                scale: activeIndex === index ? 1.2 : 1
                            }}
                            onClick={() => setPosition(loop ? index + 1 : index)}
                            transition={{ duration: 0.15 }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
