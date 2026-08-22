import type { Metadata } from "next";
import EventRequestClient from "./EventRequestClient";

export const metadata: Metadata = {
  title: "Event Request | Elizabeth Andrews",
  description: "Invite Elizabeth Andrews to guide a group session, retreat, private event, or ceremonial practice space.",
};

export default function Page() {
  return <EventRequestClient />;
}
