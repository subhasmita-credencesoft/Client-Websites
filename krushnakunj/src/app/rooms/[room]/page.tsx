import type { Metadata } from "next";
import RoomExplorer from "@/components/rooms/RoomExplorer";
import { resolveRoomIdFromSlug, staticRoomRouteParams } from "@/lib/hotelmateApi";

type RoomDetailPageProps = { params: Promise<{ room: string }> };

export function generateStaticParams() {
  return staticRoomRouteParams;
}

export const metadata: Metadata = { title: "Room details" };

export default async function RoomDetailPage({ params }: RoomDetailPageProps) {
  const { room } = await params;
  return <RoomExplorer detailed roomId={resolveRoomIdFromSlug(room)} />;
}
