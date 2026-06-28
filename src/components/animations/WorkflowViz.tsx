'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Brain, Database, Mail, Bell, FileText } from 'lucide-react'

interface NodeData {
  id: string
  label: string
  icon: React.ReactNode
  x: number
  y: number
  isOutput?: boolean
}

interface EdgeData {
  id: string
  x1: number
  y1: number
  x2: number
  y2: number
}

const NODE_W = 148
const NODE_H = 44

const nodes: NodeData[] = [
  { id: 'trigger',  label: 'New Lead',        icon: <Zap size={13} />,      x: 96,  y: 20 },
  { id: 'ai',       label: 'AI Qualifier',     icon: <Brain size={13} />,    x: 96,  y: 100 },
  { id: 'crm',      label: 'CRM Update',       icon: <Database size={13} />, x: 260, y: 100, isOutput: true },
  { id: 'email',    label: 'Email Sequence',   icon: <Mail size={13} />,     x: 96,  y: 180 },
  { id: 'slack',    label: 'Slack Alert',      icon: <Bell size={13} />,     x: 260, y: 180, isOutput: true },
  { id: 'report',   label: 'Report Generator', icon: <FileText size={13} />, x: 96,  y: 260, isOutput: true },
]

const edges: EdgeData[] = [
  { id: 'e1', x1: 96 + NODE_W/2, y1: 20 + NODE_H,  x2: 96 + NODE_W/2,  y2: 100 },
  { id: 'e2', x1: 96 + NODE_W,   y1: 100 + NODE_H/2, x2: 260,           y2: 100 + NODE_H/2 },
  { id: 'e3', x1: 96 + NODE_W/2, y1: 100 + NODE_H, x2: 96 + NODE_W/2,  y2: 180 },
  { id: 'e4', x1: 96 + NODE_W,   y1: 180 + NODE_H/2, x2: 260,           y2: 180 + NODE_H/2 },
  { id: 'e5', x1: 96 + NODE_W/2, y1: 180 + NODE_H, x2: 96 + NODE_W/2,  y2: 260 },
]

const SVG_W = 420
const SVG_H = 320

export default function WorkflowViz() {
  const ref = useRef<SVGSVGElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Glow behind diagram */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(37,99,235,0.08) 0%, transparent 70%)',
        }}
      />
      <svg
        ref={ref}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        width="100%"
        height="100%"
        style={{ maxHeight: 380, overflow: 'visible' }}
        aria-label="Automation workflow diagram"
      >
        {/* Edge lines */}
        {edges.map((e, i) => (
          <g key={e.id}>
            <line
              x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Animated pulse dot */}
            {isInView && (
              <motion.circle
                r={3}
                fill="#7EF0A2"
                filter="drop-shadow(0 0 4px #7EF0A2)"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [e.x1, e.x2],
                  y: [e.y1, e.y2],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.4,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: 'linear',
                }}
              />
            )}
          </g>
        ))}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Card background */}
            <rect
              x={node.x}
              y={node.y}
              width={NODE_W}
              height={NODE_H}
              rx={10}
              fill="#1E293B"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            {/* Icon background pill */}
            <rect
              x={node.x + 10}
              y={node.y + (NODE_H - 24) / 2}
              width={24}
              height={24}
              rx={6}
              fill={node.isOutput ? 'rgba(126,240,162,0.12)' : 'rgba(37,99,235,0.15)'}
            />
            {/* Icon (foreignObject for Lucide) */}
            <foreignObject
              x={node.x + 10 + 5.5}
              y={node.y + (NODE_H - 13) / 2}
              width={13}
              height={13}
            >
              <div
                style={{
                  color: node.isOutput ? '#7EF0A2' : '#2563EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 13,
                  height: 13,
                }}
              >
                {node.icon}
              </div>
            </foreignObject>
            {/* Label */}
            <text
              x={node.x + 42}
              y={node.y + NODE_H / 2 + 5}
              fontSize={12}
              fontFamily="var(--font-sans)"
              fontWeight={500}
              fill="#CBD5E1"
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
