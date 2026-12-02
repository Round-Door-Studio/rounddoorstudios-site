import { NextResponse } from 'next/server'

export function POST() {
  return NextResponse.json({ error: 'New memberships are no longer available' }, { status: 410 })
}
