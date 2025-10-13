"use client";
import dynamic from "next/dynamic";

// Dynamic import with SSR disabled — allowed here because this file is itself client
const AddToCalendarButton = dynamic(() => import("./AddToCalendarButton"), {
  ssr: false,
});

export default function AddToCalendarWrapper(props) {
  return <AddToCalendarButton {...props} />;
}
