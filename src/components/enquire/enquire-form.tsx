"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { destinations, journeys, stays } from "@/lib/data";
import { cn } from "@/lib/utils";

export type EnquireDefaults = {
  destination?: string;
  journey?: string;
  stay?: string;
};

const fieldClass =
  "h-11 rounded-md border-white/15 bg-white/5 text-foreground placeholder:text-muted-foreground";

export function EnquireForm({
  defaults,
  className,
}: {
  defaults?: EnquireDefaults;
  className?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const interestOptions = useMemo(
    () => [
      "Big Five",
      "Migration",
      "Family",
      "Honeymoon",
      "Photography",
      "Walking",
    ],
    [],
  );

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-lg border border-white/10 bg-dusk/80 px-6 py-10 text-center",
          className,
        )}
      >
        <p className="type-section text-primary">Thank you</p>
        <p className="type-body mx-auto mt-4 max-w-md text-muted-foreground">
          Your enquiry is with our hosts. We typically reply within one business
          day with itinerary ideas and availability.
        </p>
        <Button size="lg" className="mt-8" onClick={() => setSubmitted(false)}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      className={cn("space-y-5", className)}
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            required
            className={fieldClass}
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            className={fieldClass}
            placeholder="you@email.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <Input
            id="phone"
            name="phone"
            className={fieldClass}
            placeholder="+1 …"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="party">Party size</Label>
          <Input
            id="party"
            name="party"
            type="number"
            min={1}
            defaultValue={2}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="destination">Preferred destination</Label>
          <select
            id="destination"
            name="destination"
            defaultValue={defaults?.destination ?? ""}
            className={cn(
              fieldClass,
              "flex w-full px-2.5 text-sm outline-none",
            )}
          >
            <option value="">Any / not sure</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug} className="bg-background">
                {d.name} · {d.region}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="journey">Journey</Label>
          <select
            id="journey"
            name="journey"
            defaultValue={defaults?.journey ?? ""}
            className={cn(
              fieldClass,
              "flex w-full px-2.5 text-sm outline-none",
            )}
          >
            <option value="">Flexible</option>
            {journeys.map((j) => (
              <option key={j.slug} value={j.slug} className="bg-background">
                {j.title}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="stay">Stay interest</Label>
          <select
            id="stay"
            name="stay"
            defaultValue={defaults?.stay ?? ""}
            className={cn(
              fieldClass,
              "flex w-full px-2.5 text-sm outline-none",
            )}
          >
            <option value="">Open to suggestions</option>
            {stays.map((s) => (
              <option key={s.slug} value={s.slug} className="bg-background">
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="dates">Travel dates</Label>
          <Input
            id="dates"
            name="dates"
            className={fieldClass}
            placeholder="e.g. Sep 2027 · flexible"
          />
        </div>
      </div>

      <fieldset className="space-y-3">
        <LegendLike>Interests</LegendLike>
        <div className="flex flex-wrap gap-2">
          {interestOptions.map((interest) => (
            <label
              key={interest}
              className="cursor-pointer rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-foreground/85 transition has-[:checked]:border-primary has-[:checked]:bg-primary/15 has-[:checked]:text-primary"
            >
              <input
                type="checkbox"
                name="interests"
                value={interest}
                className="sr-only"
              />
              {interest}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          className="min-h-28 rounded-md border-white/15 bg-white/5"
          placeholder="Tell us how you like to travel…"
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto sm:min-w-48">
        Send enquiry
      </Button>
    </form>
  );
}

function LegendLike({ children }: { children: React.ReactNode }) {
  return (
    <legend className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
      {children}
    </legend>
  );
}
