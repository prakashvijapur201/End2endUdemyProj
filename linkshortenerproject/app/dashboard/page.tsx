
import Image from "next/image";
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import React from 'react';

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) {
    // Redirect to home and trigger the sign-in modal via the query param
    redirect('/?signin=true');
  }

  return (
    <main>
      <h1>Dashboard</h1>
    </main>
  );
}
