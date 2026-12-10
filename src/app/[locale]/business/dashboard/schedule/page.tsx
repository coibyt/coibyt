import type { Metadata } from "next";
import { auth } from "@/auth";
import { redirect } from "@/i18n/navigation";
import { getBusinessAccess } from "@/lib/current-business";
import { ownerWeekBoard, personForUser, scheduleIsOn, staffWeekPage } from "@/lib/week-schedule";
import { weekScheduleStrings } from "@/lib/week-schedule-strings";
import { OwnerWeekBoard } from "@/components/week-schedule/owner-week-board";
import { StaffWeek } from "@/components/week-schedule/staff-week";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: weekScheduleStrings(locale).nav };
}

/** Lịch làm việc tuần: the owner turns it on and approves new weeks; a staff
 * member keeps next week's hours or sends new ones. */
export default async function WeekSchedulePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const S = weekScheduleStrings(locale);
  const [access, session] = await Promise.all([getBusinessAccess(), auth()]);
  if (!access || !session?.user) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }

  if (access.isOwner) {
    return <OwnerWeekBoard data={await ownerWeekBoard(access.business.ownerId)} locale={locale} />;
  }

  const person = await personForUser(session.user.id);
  const notice = (text: string) => <p className="mx-auto max-w-xl rounded-3xl bg-white px-6 py-10 text-center text-sm text-ink-600 ring-1 ring-ink-100">{text}</p>;
  if (!person) return notice(S.noLogin);
  if (!(await scheduleIsOn(person.ownerId))) return notice(S.turnedOff);
  return <StaffWeek data={await staffWeekPage(person)} locale={locale} />;
}
