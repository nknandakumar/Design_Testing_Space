"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValue } from "motion/react";

import { cn } from "@/lib/utils"

/**
 * A custom pointer component that displays an animated cursor.
 * Add this as a child to any component to enable a custom pointer when hovering.
 * You can pass custom children to render as the pointer.
 *
 * @component
 * @param {HTMLMotionProps<"div">} props - The component props
 */
export function Pointer(
  {
    className,
    style,
    children,
    // Reusable appearance props (defaults preserve current design)
    label = "view",
    buttonBg = "#E23744",
    buttonTextColor = "#FFFFFF",
    buttonBorderColor = "#000000",
    buttonBorderWidth = 4,
    svgFill = "#E23744",
    svgStroke = "#000000",
    svgStrokeWidth = 3,
    ...props
    
  }
) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [isActive, setIsActive] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    if (typeof window !== "undefined" && containerRef.current) {
      // Get the parent element directly from the ref
      const parentElement = containerRef.current.parentElement

      if (parentElement) {
        // Add cursor-none to parent
        parentElement.style.cursor = "none"

        // Add event listeners to parent
        const handleMouseMove = (e) => {
          x.set(e.clientX)
          y.set(e.clientY)
        }

        const handleMouseEnter = (e) => {
          x.set(e.clientX)
          y.set(e.clientY)
          setIsActive(true)
        }

        const handleMouseLeave = () => {
          setIsActive(false)
        }

        parentElement.addEventListener("mousemove", handleMouseMove)
        parentElement.addEventListener("mouseenter", handleMouseEnter)
        parentElement.addEventListener("mouseleave", handleMouseLeave)

        return () => {
          parentElement.style.cursor = ""
          parentElement.removeEventListener("mousemove", handleMouseMove)
          parentElement.removeEventListener("mouseenter", handleMouseEnter)
          parentElement.removeEventListener("mouseleave", handleMouseLeave)
        };
      }
    }
  }, [x, y])

  return (
    <>
      <div ref={containerRef} />
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="pointer-events-none fixed z-50 transform-[translate(-50%,-50%)]"
            style={{
              top: y,
              left: x,
              ...style,
            }}
            initial={{
              scale: 0,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0,
              opacity: 0,
            }}
            {...props}>



            <div className="relative inline-block">
              <button
                type="button"
                className="relative inline-flex items-center justify-center px-4   py-2 rounded-full font-extrabold italic tracking-wide text-3xl"
                style={{
                  lineHeight: 1,
                  backgroundColor: buttonBg,
                  color: buttonTextColor,
                  borderColor: buttonBorderColor,
                  borderWidth: buttonBorderWidth,
                  borderStyle: "solid",
                }}
              >
                {label}
              </button>

              {/* arrow */}
              <svg className=" absolute w-8 h-8 rotate-180 -left-4 -bottom-5  " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path d="M477.9 75.5c4.5-11.8 1.7-25.2-7.2-34.1s-22.3-11.8-34.1-7.2l-416 160C7.9 199-.3 211.2 0 224.7s9.1 25.4 21.9 29.6l176.8 58.9 58.9 176.8c4.3 12.8 16.1 21.6 29.6 21.9s25.7-7.9 30.6-20.5l160-416z"
                  fill={svgFill}
                  stroke={svgStroke}
                  strokeWidth={svgStrokeWidth}
                  vectorEffect="non-scaling-stroke"
                  strokeLinejoin="miter"
                  strokeLinecap="miter" />
              </svg>
            </div>

          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}
