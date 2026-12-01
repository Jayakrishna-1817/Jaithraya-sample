// Jaithraya UI kit showcase: one small working example of every installed library.
import { useState } from 'react'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import { Briefcase, Search, GripVertical, Sparkles } from 'lucide-react'
import { useFloating, offset, flip, shift, autoUpdate } from '@floating-ui/react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Bar, BarChart, XAxis } from 'recharts'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Toaster } from '@/components/ui/sonner'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@/components/ui/command'
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel'
import { ChartContainer } from '@/components/ui/chart'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { Marquee } from '@/components/ui/marquee'
import { NumberTicker } from '@/components/ui/number-ticker'
import { BorderBeam } from '@/components/ui/border-beam'

const weekly = [
  { day: 'Mon', apps: 12 }, { day: 'Tue', apps: 18 }, { day: 'Wed', apps: 15 },
  { day: 'Thu', apps: 22 }, { day: 'Fri', apps: 19 },
]
const chartConfig = { apps: { label: 'Applications', color: '#c2531f' } }

function SortableRow({ id }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id })
  return (
    <li ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }}
      className="flex items-center gap-2 rounded-md border bg-white px-3 py-2 text-sm">
      <button {...attributes} {...listeners} aria-label={`Reorder ${id}`} className="cursor-grab text-neutral-400">
        <GripVertical size={16} />
      </button>
      {id}
    </li>
  )
}

function FloatingHint() {
  const [open, setOpen] = useState(false)
  const { refs, floatingStyles } = useFloating({
    open, placement: 'top', middleware: [offset(8), flip(), shift()], whileElementsMounted: autoUpdate,
  })
  return (
    <>
      <Button ref={refs.setReference} variant="outline" onClick={() => setOpen((o) => !o)}>Floating UI</Button>
      {open && (
        <div ref={refs.setFloating} style={floatingStyles} className="rounded-md bg-neutral-900 px-2 py-1 text-xs text-white">
          Positioned by @floating-ui/react
        </div>
      )}
    </>
  )
}

export default function App() {
  const [roles, setRoles] = useState(['Data Analyst', 'Software Engineer', 'Product Manager'])
  const onDragEnd = ({ active, over }) => {
    if (over && active.id !== over.id) setRoles((r) => arrayMove(r, r.indexOf(active.id), r.indexOf(over.id)))
  }

  return (
    <TooltipProvider>
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-12">
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="flex items-center gap-2 text-3xl font-bold">
          <Sparkles className="text-orange-600" /> Jaithraya UI kit
        </motion.h1>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => toast.success('Application submitted', { description: 'Screenshot saved to your dashboard.' })}>
            Sonner toast
          </Button>
          <Tooltip>
            <TooltipTrigger asChild><Button variant="outline">Radix tooltip</Button></TooltipTrigger>
            <TooltipContent>Accessible by keyboard and screen reader</TooltipContent>
          </Tooltip>
          <Popover>
            <PopoverTrigger asChild><Button variant="outline"><Search size={16} /> cmdk search</Button></PopoverTrigger>
            <PopoverContent className="p-0">
              <Command>
                <CommandInput placeholder="Search roles…" />
                <CommandList>
                  <CommandEmpty>No roles found.</CommandEmpty>
                  <CommandGroup heading="Roles">
                    {roles.map((r) => <CommandItem key={r}><Briefcase size={14} /> {r}</CommandItem>)}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <FloatingHint />
          <ShimmerButton>Magic UI shimmer</ShimmerButton>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="relative overflow-hidden">
            <CardHeader><CardTitle>Applied this week</CardTitle></CardHeader>
            <CardContent>
              <p className="text-4xl font-bold"><NumberTicker value={86} /></p>
              <ChartContainer config={chartConfig} className="mt-4 h-40 w-full">
                <BarChart data={weekly}><XAxis dataKey="day" tickLine={false} axisLine={false} />
                  <Bar dataKey="apps" fill="var(--color-apps)" radius={4} /></BarChart>
              </ChartContainer>
            </CardContent>
            <BorderBeam />
          </Card>

          <Card>
            <CardHeader><CardTitle>Priority roles (dnd kit)</CardTitle></CardHeader>
            <CardContent>
              <DndContext collisionDetection={closestCenter} onDragEnd={onDragEnd}>
                <SortableContext items={roles} strategy={verticalListSortingStrategy}>
                  <ul className="space-y-2">{roles.map((r) => <SortableRow key={r} id={r} />)}</ul>
                </SortableContext>
              </DndContext>
            </CardContent>
          </Card>
        </div>

        <div className="px-12">
          <Carousel>
            <CarouselContent>
              {['06:00 New roles', '10:00 Tailored résumé', '14:00 Submitted'].map((s) => (
                <CarouselItem key={s} className="md:basis-1/2">
                  <Card><CardContent className="py-10 text-center font-medium">{s}</CardContent></Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious /><CarouselNext />
          </Carousel>
        </div>

        <Marquee pauseOnHover className="[--duration:20s]">
          {['F-1', 'OPT', 'STEM OPT', 'H-1B ready', 'Visa-aware'].map((t) => (
            <span key={t} className="rounded-full border px-4 py-1 text-sm">{t}</span>
          ))}
        </Marquee>
      </main>
      <Toaster />
    </TooltipProvider>
  )
}
