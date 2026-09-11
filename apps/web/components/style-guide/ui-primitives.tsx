"use client";

import { AdSlot } from "@/components/layout/AdSlot";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Divider,
  Input,
  JLPT_LEVELS,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";

export function UiPrimitives() {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="mb-4 font-display text-24 font-semibold text-ink">
          Buttons
        </h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-24 font-semibold text-ink">
          Cards
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Default card</CardTitle>
              <CardDescription>Sand fill, 1px border, no shadow.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-sans text-14 text-ink-soft">
                Hierarchy from spacing and border weight, not elevation.
              </p>
            </CardContent>
          </Card>
          <Card border="emphasis">
            <CardHeader>
              <CardTitle>Emphasis card</CardTitle>
              <CardDescription>Heavier border for nested hierarchy.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button size="sm">Action</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-24 font-semibold text-ink">
          Form controls
        </h2>
        <div className="grid max-w-md gap-4">
          <div className="space-y-2">
            <Label htmlFor="word-search">Search</Label>
            <Input id="word-search" placeholder="例: ありがとう" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="jlpt-select">JLPT level</Label>
            <Select>
              <SelectTrigger id="jlpt-select">
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                {JLPT_LEVELS.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-24 font-semibold text-ink">
          JLPT badges
        </h2>
        <div className="flex flex-wrap gap-2">
          {JLPT_LEVELS.map((level) => (
            <Badge key={level} level={level} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-24 font-semibold text-ink">
          Tabs
        </h2>
        <Tabs defaultValue="strokes">
          <TabsList>
            <TabsTrigger value="strokes">Stroke order</TabsTrigger>
            <TabsTrigger value="examples">Examples</TabsTrigger>
          </TabsList>
          <TabsContent value="strokes">
            <p className="font-sans text-14 text-ink-soft">
              Stroke-order diagram placeholder.
            </p>
          </TabsContent>
          <TabsContent value="examples">
            <p className="font-sans text-14 text-ink-soft">
              Example sentences for this kanji.
            </p>
          </TabsContent>
        </Tabs>
      </section>

      <section>
        <h2 className="mb-4 font-display text-24 font-semibold text-ink">
          Ad slots (dev placeholders)
        </h2>
        <p className="mb-4 font-sans text-14 text-ink-soft">
          Reserved min-heights prevent CLS. Lazy-loaded when scrolled into view.
        </p>
        <div className="space-y-6">
          <AdSlot placement="in-content" />
          <AdSlot placement="end" />
          <AdSlot placement="tool-results" />
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-24 font-semibold text-ink">
          Divider &amp; skeleton
        </h2>
        <p className="font-sans text-14 text-ink-soft">Above the divider</p>
        <Divider />
        <p className="font-sans text-14 text-ink-soft">Below the divider</p>
        <div className="mt-4 space-y-2">
          <Skeleton className="h-4 w-3/4" variant="text" />
          <Skeleton className="h-4 w-1/2" variant="text" />
          <Skeleton className="h-24 w-full" />
        </div>
      </section>
    </div>
  );
}
