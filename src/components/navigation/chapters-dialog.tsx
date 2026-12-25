import { useState } from 'react'
import { ChapterList } from '@/components/navigation/chapter-list'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export function ChaptersDialog() {
  const [open, setOpen] = useState(false)

  return (
    // "trap-focus" leaves the page scrollable, so that choosing a chapter can scroll to it straight away.
    <Dialog open={open} onOpenChange={setOpen} modal="trap-focus">
      <DialogTrigger render={<Button variant="plain" size="none" />}>Chapters</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-40px)] w-[min(420px,calc(100vw-40px))] max-w-none gap-0 overflow-auto rounded-[28px] px-7.5 py-6.5 text-lg ring-0 sm:max-w-none"
      >
        <DialogTitle className="text-[22px] font-semibold text-primary">Chapters</DialogTitle>
        <ChapterList onChoose={() => setOpen(false)} />
        <DialogClose render={<Button className="justify-self-start" />}>Close</DialogClose>
      </DialogContent>
    </Dialog>
  )
}
