"use client";

import { useParams } from 'next/navigation';
import { staffData, attendanceData } from '@/data/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

type AttendanceStatus = "Present" | "Absent" | "Late";

export default function AttendancePage() {
  const params = useParams();
  const staffId = params.id as string;
  
  const staffMember = staffData.find(s => s.id === staffId);
  const staffAttendance = attendanceData[staffId] || [];

  const attendanceModifiers = useMemo(() => {
    const modifiers: Record<string, Date[]> = {
      present: [],
      absent: [],
      late: [],
    };
    staffAttendance.forEach(record => {
      const date = new Date(record.date);
      if (record.status === 'Present') modifiers.present.push(date);
      if (record.status === 'Absent') modifiers.absent.push(date);
      if (record.status === 'Late') modifiers.late.push(date);
    });
    return modifiers;
  }, [staffAttendance]);

  if (!staffMember) {
    return <div>Staff not found</div>;
  }

  const statusCounts = {
    present: attendanceModifiers.present.length,
    absent: attendanceModifiers.absent.length,
    late: attendanceModifiers.late.length,
  };

  return (
    <div className="space-y-4">
       <Link href="/staff">
            <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Staff List
            </Button>
        </Link>
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                     <Avatar className="h-16 w-16">
                        <AvatarImage src={`https://placehold.co/100x100.png`} alt={staffMember.name} data-ai-hint="person avatar" />
                        <AvatarFallback>{staffMember.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle>Attendance for {staffMember.name}</CardTitle>
                        <CardDescription>
                            Viewing attendance records for July 2024.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <Calendar
                        mode="multiple"
                        selected={[...attendanceModifiers.present, ...attendanceModifiers.absent, ...attendanceModifiers.late]}
                        month={new Date(2024, 6)}
                        className="rounded-md border p-0"
                        modifiers={attendanceModifiers}
                        modifiersClassNames={{
                            present: 'bg-green-500/20 text-green-800',
                            absent: 'bg-red-500/20 text-red-800',
                            late: 'bg-yellow-500/20 text-yellow-800',
                        }}
                    />
                </div>
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Summary</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                            <span>Present:</span>
                            <Badge className="bg-green-500/20 text-green-700">{statusCounts.present} days</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>Late:</span>
                            <Badge className="bg-yellow-500/20 text-yellow-700">{statusCounts.late} days</Badge>
                        </div>
                         <div className="flex justify-between items-center">
                            <span>Absent:</span>
                            <Badge variant="destructive">{statusCounts.absent} days</Badge>
                        </div>
                    </div>
                     <h3 className="text-lg font-medium pt-4">Legend</h3>
                     <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded-full bg-green-500/20 border border-green-400" />
                            <span>Present</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded-full bg-yellow-500/20 border border-yellow-400" />
                            <span>Late</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded-full bg-red-500/20 border border-red-400" />
                            <span>Absent</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
