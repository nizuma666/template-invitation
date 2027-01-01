"use client";
import { Fragment } from "react";
import SectionHeading from "./components/section_heading";
import IndicatorDots from "./components/indicator_dots";
import EventCard from "./components/event_card";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Section3({ content }: { content: any }) {
  const events = content?.events ?? [];

  return (
    <section id="acara" className="flex w-full flex-col items-center overflow-hidden bg-white py-[60px] px-6">
      <div className="w-full max-w-[364px]">
        <SectionHeading title={content?.title ?? "Save The Date"} showIndicator={false} />
      </div>

      <div className="mt-4 flex w-full max-w-[364px] flex-col items-center gap-4">
        {events.map((event: any, index: number) => (
          <Fragment key={event.title ?? index}>
            {index > 0 ? <IndicatorDots /> : null}

            <EventCard
              title={event.title}
              icon={event.icon}
              date={event.date}
              time={event.time}
              address={event.address}
              mapLink={event.mapLink}
              buttonLabel={content?.button}
            />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
