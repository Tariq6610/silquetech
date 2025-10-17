"use client"

import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const frameworks = [
  {
    value: "UI/UX Designing",
    label: "UI/UX Designing",
  },
  {
    value: "Web Development",
    label: "Web Development",
  },
  {
    value: "Artificial Intelligence",
    label: "Artificial Intelligence",
  },
  {
    value: "E-Commerse Solution",
    label: "E-Commerse Solution",
  },
  {
    value: "Graphic Designer",
    label: "Graphic Designer",
  },
]

export function Combobox() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between border-[#52525385] bg-transparent hover:bg-[#1E1E1E] hover:text-white text-white shadow-2xl"
        >
          {value
            ? frameworks.find((framework) => framework.value === value)?.label
            : "Select Domain..."}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0 rounded-3xl bg-black border-black">
        <Command >
          <CommandInput className="" placeholder="Search Domain..." />
          <CommandList className="bg-black">
            <CommandEmpty>No Domain found.</CommandEmpty>
            <CommandGroup className="font-clash font-medium">
              {frameworks.map((framework) => (
                <CommandItem
                  key={framework.value}
                  value={framework.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4 text-black",
                      value === framework.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {framework.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}